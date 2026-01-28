FROM node:18-alpine

WORKDIR /app

# Install json-server globally
RUN npm install -g json-server@0.17.4

# Copy database
COPY db.json /data/db.json

EXPOSE 8000

CMD ["json-server", "--host", "0.0.0.0", "--port", "8000", "--watch", "/data/db.json"]
