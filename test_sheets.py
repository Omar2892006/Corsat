#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
اختبار سريع لـ Google Sheets
"""

import json
import os

CREDENTIALS_FILE = "credentials.json"
SPREADSHEET_NAME = "Ta3allam Pro - Database"

def quick_test():
    print("=" * 60)
    print("🔬 اختبار سريع لـ Google Sheets")
    print("=" * 60)

    # 1. Check file exists
    if not os.path.exists(CREDENTIALS_FILE):
        print(f"
❌ [{CREDENTIALS_FILE}] غير موجود!")
        print("   ضع الملف في نفس المجلد")
        return False
    print(f"
✅ [{CREDENTIALS_FILE}] موجود")

    # 2. Check JSON valid
    try:
        with open(CREDENTIALS_FILE, 'r') as f:
            data = json.load(f)
    except:
        print("❌ الملف تالف (مش JSON صح)")
        return False
    print("✅ الملف JSON صحيح")

    # 3. Check type
    if data.get("type") != "service_account":
        print(f"
❌ نوع الملف: '{data.get('type', 'unknown')}'")
        print("   لازم يكون 'service_account'")
        print("   انت بتستخدم OAuth Client ID مش Service Account!")
        print("   ارجع Google Cloud → Credentials → Create → Service Account Key")
        return False
    print("✅ نوع الملف: Service Account (صح)")

    # 4. Check email
    email = data.get("client_email", "")
    print(f"
📧 Service Account: {email}")

    if not email.endswith(".iam.gserviceaccount.com"):
        print("⚠️ الإيميل غريب - لازم ينتهي بـ .iam.gserviceaccount.com")

    # 5. Try import
    try:
        import gspread
        from google.oauth2.service_account import Credentials
        print("
✅ gspread مثبت")
        print("✅ google-auth مثبت")
    except ImportError as e:
        print(f"
❌ مكتبة ناقصة: {e}")
        print("   شغل: pip install gspread google-auth")
        return False

    # 6. Try auth
    try:
        credentials = Credentials.from_service_account_file(
            CREDENTIALS_FILE,
            scopes=['https://www.googleapis.com/auth/spreadsheets',
                    'https://www.googleapis.com/auth/drive']
        )
        gc = gspread.authorize(credentials)
        print("
✅ تم الاتصال بـ Google")
    except Exception as e:
        print(f"
❌ فشل الاتصال: {e}")
        return False

    # 7. Try open spreadsheet
    try:
        spreadsheet = gc.open(SPREADSHEET_NAME)
        print(f"
✅ تم العثور على: '{SPREADSHEET_NAME}'")
        print(f"   الرابط: {spreadsheet.url}")
    except gspread.SpreadsheetNotFound:
        print(f"
❌ لم يتم العثور على: '{SPREADSHEET_NAME}'")
        print("
💡 الحلول:")
        print("   1. أنشئ Sheet جديد باسم 'Ta3allam Pro - Database'")
        print(f"   2. شاركه مع: {email}")
        print("   3. الصلاحية: Editor")
        return False
    except Exception as e:
        print(f"
❌ خطأ: {e}")
        return False

    # 8. Try write
    try:
        sheet = spreadsheet.sheet1
        sheet.update_cell(1, 1, "TEST_OK")
        val = sheet.cell(1, 1).value
        if val == "TEST_OK":
            print("
✅ اختبار الكتابة نجح!")
            print("
🎉 كل شيء يعمل بشكل صحيح!")
            return True
    except Exception as e:
        print(f"
❌ فشل الكتابة: {e}")
        print("   الحل: تأكد من إعطاء صلاحية Editor")
        return False

if __name__ == '__main__':
    success = quick_test()
    print("
" + "=" * 60)
    if not success:
        print("
📖 اقرأ ملف TROUBLESHOOTING.md للمزيد من التفاصيل")
    print("=" * 60)