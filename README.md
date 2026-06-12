🧠 NeuroChat AI
Современный AI-чат с авторизацией, историей сообщений и базой данных.


⸻


🚀 Возможности
🔐 Регистрация и авторизация пользователей
🔑 JWT Access и Refresh Tokens
💬 Общение с искусственным интеллектом
📁 Сохранение истории диалогов
🗑️ Удаление чатов
📊 Статистика пользователя
🌙 Современный адаптивный интерфейс
⚡ Быстрая работа благодаря FastAPI и React


⸻


🛠 Технологии
Backend
FastAPI
SQLAlchemy
PostgreSQL (Neon)
Pydantic
JWT
Bcrypt
Hugging Face Transformers
Uvicorn
Frontend
React
Vite
Tailwind CSS
Axios
React Router
Framer Motion


⸻


📂 Структура проекта
NeuroChatAI/
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── database.py
│   │   ├── security.py
│   │   └── ai_model.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md


⸻


⚙️ Установка
1. Клонирование проекта
git clone https://github.com/yourusername/NeuroChatAI.git
cd NeuroChatAI
2. Запуск Backend
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt
Создайте файл .env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
Запуск сервера:
python main.py
или
uvicorn main:app --reload
Backend:
http://localhost:8000
Swagger Docs:
http://localhost:8000/docs


⸻


3. Запуск Frontend
cd frontend

npm install

npm run dev
Frontend:
http://localhost:5173


⸻


🤖 AI Модель
Пример подключения Hugging Face:
from transformers import pipeline

chatbot = pipeline(
    "text-generation",
    model="microsoft/DialoGPT-medium"
)
Поддерживаются:
Llama
Mistral
Falcon
Gemma
Phi
DeepSeek


⸻


🔒 Безопасность
Хэширование паролей Bcrypt
JWT Авторизация
Refresh Tokens
Валидация данных
Защита от SQL-инъекций
Настройка CORS


⸻


📈 Будущие обновления
Голосовой чат
Загрузка файлов
Генерация изображений
Несколько AI моделей
WebSocket для потоковых ответов


⸻


👨‍💻 Автор
Дени Мичураев
Учебный Full-Stack проект с использованием искусственного интеллекта.


⸻
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/fff17951-41f8-4435-ae72-94a6f4c82b27" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/311ebb83-bb00-40b2-8ec2-b66940b5dc72" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/37ed111e-2eb6-4647-a799-7ea51bc6fbb0" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/41ccbf5d-a533-4750-bad4-f381c0aec7ee" />





⭐ Если проект понравился — поставьте звезду на GitH
