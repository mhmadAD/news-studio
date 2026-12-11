# تحديد بيئة Python
FROM python:3.12-slim
#تحديد مجلد العمل
WORKDIR /app/backend
#- كتابة تعليمات تثبيت المكتبات.
COPY backend/requirements.txt .
#كتابة تعليمات نسخ ملفات المشروع.
RUN pip install --no-cache-dir -r requirements.txt
COPY backend/ .
COPY policy/ /app/policy/
COPY ml/classifier.joblib /app/ml/classifier.joblib
#تحديد المنفذ وأمر التشغيل
EXPOSE 8000
CMD ["fastapi", "run", "main.py", "--host", "0.0.0.0", "--port", "8000"]
