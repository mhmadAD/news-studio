# تحديد بيئة Python
FROM python:3.12-slim
#تحديد مجلد العمل
WORKDIR /app/backend
#- كتابة تعليمات تثبيت المكتبات.
COPY backend/requirements.txt .
#كتابة تعليمات نسخ ملفات المشروع.
RUN pip install --no-cache-dir -r requirements.txt
# Copy backend files
COPY backend/ .
# Copy editorial policy
COPY policy/ /app/policy/
# Copy trained ML model
COPY ml/classifier.joblib /app/ml/classifier.joblib
#تحديد المنفذ وأمر التشغيل

RUN useradd --create-home appuser

USER appuser
EXPOSE 8000

# Check backend health
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
    CMD python -c "import os, urllib.request; urllib.request.urlopen('http://127.0.0.1:' + os.getenv('PORT', '8000') + '/health', timeout=3)" || exit 1


#نجعل التطبيق يقرأ المنفذ من متغير البيئة، وإذا لم يجده يستخدم 8000.
CMD ["sh", "-c", "exec fastapi run main.py --host 0.0.0.0 --port ${PORT:-8000}"]