#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
تعلم برو - Backend API (Updated 2026)
Python Flask Backend with Google Sheets Integration
Using modern google-auth (oauth2client is DEPRECATED)
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import json
import os
import re
import random
from datetime import datetime

# ============================================
# MODERN GOOGLE AUTH (NOT oauth2client)
# ============================================
try:
    import gspread
    from google.oauth2.service_account import Credentials
    GOOGLE_AUTH_AVAILABLE = True
except ImportError as e:
    print(f"[WARNING] Google libraries not installed: {e}")
    print("[INFO] Run: pip install gspread google-auth google-auth-oauthlib")
    GOOGLE_AUTH_AVAILABLE = False

app = Flask(__name__, static_folder='.')
CORS(app)

# ============================================
# CONFIGURATION
# ============================================
SPREADSHEET_NAME = "Ta3allam Pro - Database"
CREDENTIALS_FILE = "credentials.json"

SCOPES = [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive'
]

# ============================================
# DEBUGGING & DIAGNOSTICS
# ============================================

def diagnose_google_sheets():
    """Run full diagnostics to find why Google Sheets isn't working"""
    issues = []
    status = {"ok": False, "issues": issues, "details": {}}

    # 1. Check if credentials file exists
    if not os.path.exists(CREDENTIALS_FILE):
        issues.append(f"❌ ملف {CREDENTIALS_FILE} غير موجود في المجلد الحالي!")
        issues.append("   الحل: ضع ملف credentials.json في نفس مجلد app.py")
        status["details"]["credentials_file"] = "NOT FOUND"
        return status
    else:
        status["details"]["credentials_file"] = "FOUND"
        print(f"✅ Found {CREDENTIALS_FILE}")

    # 2. Check if credentials file is valid JSON
    try:
        with open(CREDENTIALS_FILE, 'r', encoding='utf-8') as f:
            creds_data = json.load(f)
        status["details"]["json_valid"] = "YES"
        print("✅ credentials.json is valid JSON")
    except json.JSONDecodeError as e:
        issues.append(f"❌ ملف credentials.json تالف (JSON error): {e}")
        issues.append("   الحل: حمّل ملف جديد من Google Cloud Console")
        status["details"]["json_valid"] = "NO"
        return status

    # 3. Check required fields in credentials
    required_fields = ["type", "project_id", "private_key", "client_email"]
    missing = [f for f in required_fields if f not in creds_data]
    if missing:
        issues.append(f"❌ حقول ناقصة في credentials.json: {missing}")
        issues.append("   الحل: هذا ملف OAuth Client ID مش Service Account!")
        issues.append("   لازم تنشئ Service Account Key (JSON) مش OAuth Client ID")
        status["details"]["required_fields"] = f"MISSING: {missing}"
        return status
    else:
        status["details"]["required_fields"] = "ALL PRESENT"
        print("✅ All required fields present")

    # 4. Check client_email
    client_email = creds_data.get("client_email", "")
    status["details"]["client_email"] = client_email
    print(f"📧 Service Account Email: {client_email}")

    if not client_email.endswith("@developer.gserviceaccount.com") and not client_email.endswith(".iam.gserviceaccount.com"):
        issues.append(f"⚠️ client_email غريب: {client_email}")
        issues.append("   لازم يكون @developer.gserviceaccount.com أو .iam.gserviceaccount.com")

    # 5. Check if gspread is installed
    if not GOOGLE_AUTH_AVAILABLE:
        issues.append("❌ مكتبات Google غير مثبتة!")
        issues.append("   الحل: pip install gspread google-auth")
        return status
    else:
        status["details"]["gspread"] = "INSTALLED"
        print("✅ gspread installed")

    # 6. Try to authenticate
    try:
        credentials = Credentials.from_service_account_file(
            CREDENTIALS_FILE,
            scopes=SCOPES
        )
        status["details"]["auth"] = "SUCCESS"
        print("✅ Authentication successful")
    except Exception as e:
        issues.append(f"❌ فشل في المصادقة: {e}")
        issues.append("   الحل: تأكد من صحة ملف credentials.json")
        status["details"]["auth"] = f"FAILED: {e}"
        return status

    # 7. Try to connect to Google Sheets
    try:
        gc = gspread.authorize(credentials)
        status["details"]["gspread_authorize"] = "SUCCESS"
        print("✅ gspread authorized")
    except Exception as e:
        issues.append(f"❌ فشل في تفويض gspread: {e}")
        status["details"]["gspread_authorize"] = f"FAILED: {e}"
        return status

    # 8. Try to open spreadsheet
    try:
        spreadsheet = gc.open(SPREADSHEET_NAME)
        status["details"]["spreadsheet_found"] = "YES"
        status["details"]["spreadsheet_url"] = spreadsheet.url
        print(f"✅ Spreadsheet found: {spreadsheet.url}")
    except gspread.SpreadsheetNotFound:
        issues.append(f"❌ لم يتم العثور على Spreadsheet باسم: '{SPREADSHEET_NAME}'")
        issues.append("   الحل 1: أنشئ Sheet باسم 'Ta3allam Pro - Database'")
        issues.append(f"   الحل 2: شارك الـ Sheet مع: {client_email}")
        issues.append("   الحل 3: تأكد إن الـ Sheet مش 'Restricted' (مقيد)")
        status["details"]["spreadsheet_found"] = "NOT FOUND"
        return status
    except Exception as e:
        issues.append(f"❌ خطأ في فتح الـ Spreadsheet: {e}")
        status["details"]["spreadsheet_found"] = f"ERROR: {e}"
        return status

    # 9. Check permissions by trying to list worksheets
    try:
        worksheets = spreadsheet.worksheets()
        status["details"]["worksheets"] = [w.title for w in worksheets]
        print(f"✅ Found {len(worksheets)} worksheets: {[w.title for w in worksheets]}")
    except Exception as e:
        issues.append(f"⚠️ تم العثور على الـ Sheet لكن لا يمكن قراءته: {e}")
        issues.append("   الحل: تأكد من إعطاء صلاحية 'Editor' للـ Service Account")
        status["details"]["worksheets"] = f"ERROR: {e}"
        return status

    # 10. Try to write a test cell
    try:
        test_sheet = spreadsheet.sheet1
        test_sheet.update_cell(1, 1, "TEST_CONNECTION")
        test_value = test_sheet.cell(1, 1).value
        if test_value == "TEST_CONNECTION":
            status["details"]["write_test"] = "SUCCESS"
            print("✅ Write test successful - Google Sheets is fully working!")
        else:
            issues.append("⚠️ اختبار الكتابة فشل - قيمة مختلفة")
            status["details"]["write_test"] = "MISMATCH"
    except Exception as e:
        issues.append(f"❌ فشل في اختبار الكتابة: {e}")
        issues.append("   الحل: تأكد من إعطاء صلاحية 'Editor' للـ Service Account")
        status["details"]["write_test"] = f"FAILED: {e}"
        return status

    # All checks passed!
    status["ok"] = True
    issues.append("✅ كل شيء يعمل بشكل صحيح!")
    return status


# ============================================
# GOOGLE SHEETS CLIENT (Modern google-auth)
# ============================================

def get_sheets_client():
    """Initialize Google Sheets client using modern google-auth"""
    if not GOOGLE_AUTH_AVAILABLE:
        return None

    if not os.path.exists(CREDENTIALS_FILE):
        return None

    try:
        # MODERN WAY (not oauth2client!)
        credentials = Credentials.from_service_account_file(
            CREDENTIALS_FILE,
            scopes=SCOPES
        )
        gc = gspread.authorize(credentials)
        return gc
    except Exception as e:
        print(f"[ERROR] Failed to create sheets client: {e}")
        return None


def get_or_create_sheet(client, sheet_name):
    """Get or create a worksheet in the spreadsheet"""
    if not client:
        return None
    try:
        spreadsheet = client.open(SPREADSHEET_NAME)
        try:
            worksheet = spreadsheet.worksheet(sheet_name)
        except gspread.WorksheetNotFound:
            worksheet = spreadsheet.add_worksheet(title=sheet_name, rows=1000, cols=20)
            # Add headers
            headers = get_sheet_headers(sheet_name)
            if headers:
                worksheet.append_row(headers)
        return worksheet
    except gspread.SpreadsheetNotFound:
        return None
    except Exception as e:
        print(f"[ERROR] Sheet error: {e}")
        return None


def get_sheet_headers(sheet_name):
    """Return headers for each sheet type"""
    headers_map = {
        'Payments': ['ID', 'Timestamp', 'User Email', 'Items', 'Total', 'Payment Method',
                     'Card Last 4', 'Status', 'Notes'],
        'Users': ['ID', 'Timestamp', 'Name', 'Email', 'Password Hash', 'Phone',
                  'Country', 'Registration Source'],
        'Certificates': ['ID', 'Timestamp', 'User Email', 'Course ID', 'Course Name',
                         'Instructor', 'Completion %', 'Certificate Code', 'Status'],
        'Enrollments': ['ID', 'Timestamp', 'User Email', 'Course ID', 'Course Name',
                        'Price', 'Payment Status', 'Progress %']
    }
    return headers_map.get(sheet_name)


# ============================================
# API ROUTES
# ============================================

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

# ---- DIAGNOSTICS ----
@app.route('/api/diagnose', methods=['GET'])
def api_diagnose():
    """Run full diagnostics and return results"""
    status = diagnose_google_sheets()
    return jsonify(status)

# ---- PAYMENTS ----
@app.route('/api/payment', methods=['POST'])
def process_payment():
    data = request.json

    if not data or 'items' not in data:
        return jsonify({'success': False, 'error': 'Invalid payment data'}), 400

    # Validate card if provided
    card_data = data.get('card', {})
    if card_data:
        validation = validate_card(card_data)
        if not validation['valid']:
            return jsonify({
                'success': False,
                'error': validation['message'],
                'field': validation['field']
            }), 400

    payment_id = generate_id()
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    items_str = json.dumps(data['items'], ensure_ascii=False)
    total = data.get('total', 0)
    payment_method = data.get('paymentMethod', 'card')
    card_last4 = card_data.get('number', '')[-4:] if card_data.get('number') else 'N/A'
    user_email = data.get('user', 'guest')

    # Save to Google Sheets
    client = get_sheets_client()
    saved_to_sheets = False
    if client:
        sheet = get_or_create_sheet(client, 'Payments')
        if sheet:
            try:
                sheet.append_row([
                    payment_id, timestamp, user_email, items_str, f"${total:.2f}",
                    payment_method, card_last4, 'Completed', ''
                ])
                saved_to_sheets = True
            except Exception as e:
                print(f"[ERROR] Failed to save to Sheets: {e}")

    # Always save to local backup
    save_local_backup('payments', {
        'id': payment_id,
        'timestamp': timestamp,
        'user': user_email,
        'items': data['items'],
        'total': total,
        'method': payment_method,
        'saved_to_sheets': saved_to_sheets,
        'status': 'Completed'
    })

    return jsonify({
        'success': True,
        'paymentId': payment_id,
        'savedToSheets': saved_to_sheets,
        'message': 'Payment processed successfully',
        'timestamp': timestamp
    })

# ---- USERS ----
@app.route('/api/register', methods=['POST'])
def register_user():
    data = request.json

    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'success': False, 'error': 'Email and password required'}), 400

    if not validate_email(data['email']):
        return jsonify({'success': False, 'error': 'Invalid email'}), 400

    user_id = generate_id()
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    client = get_sheets_client()
    saved_to_sheets = False
    if client:
        sheet = get_or_create_sheet(client, 'Users')
        if sheet:
            try:
                sheet.append_row([
                    user_id, timestamp, data.get('name', ''),
                    data['email'], hash_password(data['password']),
                    data.get('phone', ''), data.get('country', ''), 'Website'
                ])
                saved_to_sheets = True
            except Exception as e:
                print(f"[ERROR] Failed to save user: {e}")

    save_local_backup('users', {
        'id': user_id,
        'timestamp': timestamp,
        'name': data.get('name', ''),
        'email': data['email'],
        'saved_to_sheets': saved_to_sheets
    })

    return jsonify({
        'success': True,
        'userId': user_id,
        'savedToSheets': saved_to_sheets,
        'message': 'User registered'
    })

@app.route('/api/login', methods=['POST'])
def login_user():
    data = request.json
    if not data or not data.get('email') or not data.get('password'):
        return jsonify({'success': False, 'error': 'Missing fields'}), 400

    return jsonify({
        'success': True,
        'token': generate_token(),
        'user': {'name': data.get('name', 'User'), 'email': data['email']}
    })

# ---- CERTIFICATES ----
@app.route('/api/certificate/request', methods=['POST'])
def request_certificate():
    data = request.json

    if not data or not data.get('courseId') or not data.get('userEmail'):
        return jsonify({'success': False, 'error': 'Missing fields'}), 400

    progress = data.get('progress', 0)
    if progress < 90:
        return jsonify({
            'success': False,
            'error': f'Progress is {progress}%. Minimum 90% required.'
        }), 400

    cert_id = generate_id()
    cert_code = generate_certificate_code()
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    client = get_sheets_client()
    saved_to_sheets = False
    if client:
        sheet = get_or_create_sheet(client, 'Certificates')
        if sheet:
            try:
                sheet.append_row([
                    cert_id, timestamp, data['userEmail'], data['courseId'],
                    data.get('courseName', ''), data.get('instructor', ''),
                    f"{progress}%", cert_code, 'Issued'
                ])
                saved_to_sheets = True
            except Exception as e:
                print(f"[ERROR] Failed to save certificate: {e}")

    save_local_backup('certificates', {
        'id': cert_id,
        'timestamp': timestamp,
        'user': data['userEmail'],
        'courseId': data['courseId'],
        'code': cert_code,
        'saved_to_sheets': saved_to_sheets
    })

    return jsonify({
        'success': True,
        'certificateId': cert_id,
        'certificateCode': cert_code,
        'savedToSheets': saved_to_sheets,
        'message': 'Certificate issued'
    })

# ---- ENROLLMENTS ----
@app.route('/api/enroll', methods=['POST'])
def enroll_course():
    data = request.json
    if not data or not data.get('courseId') or not data.get('userEmail'):
        return jsonify({'success': False, 'error': 'Missing fields'}), 400

    enrollment_id = generate_id()
    timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')

    client = get_sheets_client()
    saved_to_sheets = False
    if client:
        sheet = get_or_create_sheet(client, 'Enrollments')
        if sheet:
            try:
                sheet.append_row([
                    enrollment_id, timestamp, data['userEmail'],
                    data['courseId'], data.get('courseName', ''),
                    f"${data.get('price', 0):.2f}", 'Paid', '0%'
                ])
                saved_to_sheets = True
            except Exception as e:
                print(f"[ERROR] Failed to save enrollment: {e}")

    save_local_backup('enrollments', {
        'id': enrollment_id,
        'timestamp': timestamp,
        'user': data['userEmail'],
        'saved_to_sheets': saved_to_sheets
    })

    return jsonify({
        'success': True,
        'enrollmentId': enrollment_id,
        'savedToSheets': saved_to_sheets,
        'message': 'Enrolled successfully'
    })

@app.route('/api/stats', methods=['GET'])
def get_stats():
    return jsonify({
        'totalCourses': 500,
        'totalStudents': 50000,
        'totalInstructors': 200,
        'averageRating': 4.9,
        'totalPayments': 15000,
        'totalCertificates': 8500
    })

# ============================================
# VALIDATION
# ============================================

def validate_card(card_data):
    number = card_data.get('number', '').replace(' ', '')
    name = card_data.get('name', '').strip()
    expiry = card_data.get('expiry', '')
    cvc = card_data.get('cvc', '')

    if not number:
        return {'valid': False, 'field': 'number', 'message': 'رقم البطاقة مطلوب'}
    if len(number) < 13 or len(number) > 19:
        return {'valid': False, 'field': 'number', 'message': 'رقم البطاقة يجب أن يكون بين 13 و 19 رقماً'}
    if not luhn_check(number):
        return {'valid': False, 'field': 'number', 'message': 'رقم البطاقة غير صالح (فشلت خوارزمية Luhn)'}

    if not name or len(name) < 3:
        return {'valid': False, 'field': 'name', 'message': 'الرجاء إدخال الاسم كما يظهر على البطاقة'}

    if not expiry or not re.match(r'^\d{2}\s*/\s*\d{2}$', expiry):
        return {'valid': False, 'field': 'expiry', 'message': 'تاريخ الانتهاء غير صحيح. الصيغة: MM / YY'}

    month, year = map(int, expiry.split('/'))
    now = datetime.now()
    current_year = now.year % 100
    current_month = now.month

    if month < 1 or month > 12:
        return {'valid': False, 'field': 'expiry', 'message': 'الشهر يجب أن يكون بين 1 و 12'}
    if year < current_year or (year == current_year and month < current_month):
        return {'valid': False, 'field': 'expiry', 'message': 'البطاقة منتهية الصلاحية'}

    if not cvc or len(cvc) < 3 or len(cvc) > 4:
        return {'valid': False, 'field': 'cvc', 'message': 'CVC يجب أن يكون 3 أو 4 أرقام'}

    return {'valid': True, 'message': 'Card valid'}

def luhn_check(card_number):
    total = 0
    reverse_digits = card_number[::-1]
    for i, digit in enumerate(reverse_digits):
        n = int(digit)
        if i % 2 == 1:
            n *= 2
            if n > 9:
                n -= 9
        total += n
    return total % 10 == 0

def validate_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

# ============================================
# UTILITIES
# ============================================

def generate_id():
    return f"TAP-{datetime.now().strftime('%Y%m%d%H%M%S')}-{random.randint(1000, 9999)}"

def generate_certificate_code():
    return f"CERT-{random.randint(100000, 999999)}-{datetime.now().strftime('%Y')}"

def generate_token():
    import secrets
    return secrets.token_urlsafe(32)

def hash_password(password):
    import hashlib
    return hashlib.sha256(password.encode()).hexdigest()

def save_local_backup(collection, data):
    backup_file = f'local_backup_{collection}.json'
    try:
        if os.path.exists(backup_file):
            with open(backup_file, 'r', encoding='utf-8') as f:
                backup = json.load(f)
        else:
            backup = []
        backup.append(data)
        with open(backup_file, 'w', encoding='utf-8') as f:
            json.dump(backup, f, ensure_ascii=False, indent=2)
    except Exception as e:
        print(f"[ERROR] Backup failed: {e}")

# ============================================
# MAIN
# ============================================

if __name__ == '__main__':
    print("=" * 60)
    print("  تعلم برو - Backend Server (Updated 2026)")
    print("  http://localhost:5000")
    print("=" * 60)
    print("\n🔍 Running diagnostics...")
    print("-" * 60)

    status = diagnose_google_sheets()

    print("\n" + "=" * 60)
    if status["ok"]:
        print("✅ Google Sheets connected successfully!")
    else:
        print("❌ Google Sheets connection failed!")
        print("\nالمشاكل المكتشفة:")
        for issue in status["issues"]:
            print(f"   {issue}")
    print("=" * 60)
    print("\n💡 Tip: Visit http://localhost:5000/api/diagnose for full details")
    print("🚀 Starting server...\n")

    app.run(host='0.0.0.0', port=5000, debug=True)