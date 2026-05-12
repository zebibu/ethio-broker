# ethio-broker
A marketplace app for buying and selling second-hand products

## Environment Variables

Create a local `.env` file before running the app:

```bash
VITE_API_BASE=https://www.backmarket.com/ws/
VITE_AUTH_TOKEN=your-local-token
```

Do not commit `.env`. A safe template is provided in `.env.example`.

## Run with Docker

Build the image:

```bash
docker build -t ethio-broker .
```

Run the container:

```bash
docker run --rm -p 8080:80 ethio-broker
```

Then open `http://localhost:8080`.
