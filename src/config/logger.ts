import pinoHttp from "pino-http";

export const httpLogger = pinoHttp({
  redact: ["req.headers.authorization", "req.headers.cookie"],
  serializers: {
    req: (req) => ({ method: req.method, url: req.url })
  }
});
