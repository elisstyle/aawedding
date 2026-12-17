const SPREADSHEET_ID = '1MZMATgGEqQ7yYJLQYXqHYuC6UbUGB3PN42jagH4eCr4';
const SHEET_NAME = 'Ответы';
const HEADERS = ['Дата отправки','Имя и фамилия','Участие','Автомобиль','Имена пассажиров','Напитки','Комментарий','Токен редактирования'];

function doGet() {
  return jsonResponse({ success: true, message: 'Свадебная анкета работает' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    if (!e || !e.postData || !e.postData.contents) return jsonResponse({ success:false, error:'Пустой запрос' });
    const data = JSON.parse(e.postData.contents);
    if (clean(data.action) !== 'save') return jsonResponse({ success:false, error:'Неизвестное действие' });

    const name = clean(data.name);
    const attendance = clean(data.attendance);
    const car = clean(data.car);
    const passengers = clean(data.passengers);
    const drinks = Array.isArray(data.drinks) ? data.drinks.map(clean).filter(Boolean).join(', ') : clean(data.drinks);
    const comment = clean(data.comment);
    const token = clean(data.editToken);
    if (!name || !attendance || !token) return jsonResponse({ success:false, error:'Не заполнены обязательные поля' });
    if (isCarYes(car) && !passengers) return jsonResponse({ success:false, error:'Укажите имена пассажиров' });

    const sheet = getOrCreateSheet();
    const lastRow = sheet.getLastRow();
    let row = 0;
    if (lastRow >= 2) {
      const tokens = sheet.getRange(2, 8, lastRow - 1, 1).getValues().flat();
      const found = tokens.findIndex(value => String(value) === token);
      if (found >= 0) row = found + 2;
    }
    const values = [new Date(), name, attendance, isCarYes(car) ? 'Да' : 'Нет', passengers, drinks, comment, token];
    if (row) sheet.getRange(row, 1, 1, HEADERS.length).setValues([values]);
    else sheet.appendRow(values);
    return jsonResponse({ success:true, message:'Ответ сохранён' });
  } catch (error) {
    return jsonResponse({ success:false, error:String(error && error.message || 'Не удалось сохранить ответ') });
  } finally {
    if (lock.hasLock()) lock.releaseLock();
  }
}

function getOrCreateSheet() {
  const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = spreadsheet.insertSheet(SHEET_NAME);
  sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  sheet.hideColumns(8);
  return sheet;
}
function clean(value) { return value === null || value === undefined ? '' : String(value).trim().slice(0, 3000); }
function isCarYes(value) { return /^(да|yes)/i.test(clean(value)); }
function jsonResponse(data) { return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON); }
