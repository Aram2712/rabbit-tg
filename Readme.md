# Nest.js + RabbitMQ + Telegram Notification Microservices

Микросервисная архитектура на базе Nest.js, демонстрирующая взаимодействие через RabbitMQ и интеграцию с Telegram Bot API.

## Архитектура

Проект реализован как гибридное приложение (HTTP + Microservice), включающее:

1.  **Producer (Отправитель)**:
    *   Предоставляет REST API для создания уведомлений.
    *   Генерирует уникальный `UUID` для событий (идемпотентность).
    *   Отправляет данные в RabbitMQ.
2.  **Consumer (Получатель)**:
    *   Прослушивает очередь `notifications_queue`.
    *   Обеспечивает повторную обработку и валидацию.
    *   Вызывает сервис Telegram.
3.  **Telegram Service**:
    *   Интеграция с Telegram Bot API.
    *   Отправляет форматированные уведомления.

## Технологии

*   **Framework**: Nest.js
*   **Message Broker**: RabbitMQ
*   **Documentation**: Swagger (доступна по адресу `/docs`)
*   **Validation**: class-validator
*   **Containerization**: Docker & Docker Compose
*   **Testing**: Jest

## Настройка окружения

Отредактируйте `.env` файл:

```env
RABBITMQ_URL="amqp://guest:guest@localhost:5672"
TELEGRAM_BOT_TOKEN="ВАШ_ТОКЕН"
TELEGRAM_CHAT_ID="ВАШ_ID_ЧАТА"
