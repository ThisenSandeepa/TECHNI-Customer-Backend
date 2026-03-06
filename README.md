# TECHNI-CUSTOMER-BACKEND

Basic Express backend starter for the Techni Customer app.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

Server starts on `http://localhost:5001` by default.

## Available scripts

- `npm run dev` - run with nodemon
- `npm start` - run with node
- `npm run lint` - lint source files
- `npm run lint:fix` - lint with auto-fix

## Initial endpoints

- `GET /health`
- `GET /api/health`
- `GET /api`
- `GET /api/customers`
- `POST /api/customers`

### Example payload for POST /api/customers

```json
{
  "name": "John Doe",
  "phone": "+94771234567"
}
```

Note: Customer data is currently stored in memory for quick bootstrapping.
