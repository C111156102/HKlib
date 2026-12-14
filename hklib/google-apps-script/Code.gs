/**
 * 湖口圖書館志工預約 Email 通知
 * Google Apps Script Web App
 */

const LIBRARY_EMAIL = '請填入湖口圖書館 Gmail';
const DAILY_LIMIT = 50;

function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents || '{}');

    const to = String(body.to_email || '').trim();
    const name = String(body.name || body.to_name || '').trim();
    const date = String(body.date || '').trim();
    const start = String(body.start_time || '').trim();
    const end = String(body.end_time || '').trim();
    const code = String(body.booking_code || '').trim();
    const type = String(body.type || 'created').trim();

    if (!to || !to.includes('@')) return json_({ok:false,error:'invalid_email'});
    if (!name || !date || !code) return json_({ok:false,error:'missing_fields'});

    const props = PropertiesService.getScriptProperties();
    const day = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd');
    const key = 'sent_' + day;
    const count = Number(props.getProperty(key) || '0');

    if (count >= DAILY_LIMIT) {
      return json_({ok:false,error:'daily_limit_reached'});
    }

    const cancelled = type === 'cancelled' || type === 'admin_cancelled';

    const subject = cancelled
      ? '湖口圖書館｜志工預約取消通知'
      : '湖口圖書館｜志工預約成功通知';

    const message = cancelled
      ? [
          '您好 ' + name + '：',
          '',
          '您的湖口圖書館志工服務預約已取消。',
          '',
          '服務日期：' + date,
          '服務時段：' + start + '～' + end,
          '預約代碼：' + code,
          '',
          '如非本人操作，請聯絡湖口圖書館。',
          '',
          '湖口圖書館 敬上'
        ].join('\n')
      : [
          '您好 ' + name + '：',
          '',
          '您的湖口圖書館志工服務預約已成功。',
          '',
          '服務日期：' + date,
          '服務時段：' + start + '～' + end,
          '志工姓名：' + name,
          '預約代碼：' + code,
          '',
          '請妥善保留您的預約代碼；如需取消預約，需搭配原登記電話。',
          '',
          '湖口圖書館 敬上'
        ].join('\n');

    MailApp.sendEmail({
      to: to,
      subject: subject,
      body: message,
      name: '湖口圖書館',
      replyTo: LIBRARY_EMAIL
    });

    props.setProperty(key, String(count + 1));
    return json_({ok:true});
  } catch (err) {
    return json_({ok:false,error:String(err)});
  }
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
