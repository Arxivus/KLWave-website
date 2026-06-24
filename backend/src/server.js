require("./config/env");
const express = require("express");
const { buildCors } = require("./config/cors");
const { port, nodeEnv } = require("./config/env");
const { checkDbConnection } = require("./db/pool");
const apiRouter = require("./routes/api");
const sendContactsRouter = require("./routes/sendContacts");
const calculatedCostRouter = require("./routes/calculatedCost");
const profileRouter = require("./routes/profile");
const applicationsRouter = require("./routes/applications");
const { warmUpCoefficientsCache } = require("./services/costCalculator/coefficientsCache");

const app = express();

app.disable("x-powered-by");
app.use(buildCors());
app.use(express.json());
app.use("/api", apiRouter);
app.use("/profile", profileRouter);
app.use("/applications", applicationsRouter);
app.use(sendContactsRouter);
app.use(calculatedCostRouter);

/**
 * GET `/health` — проверка живости сервиса и PostgreSQL.
 */
app.get("/health", async (_req, res) => {
  try {
    await checkDbConnection();

    res.status(200).json({
      ok: true,
      env: nodeEnv,
      db: "up",
    });
  } catch (error) {
    res.status(503).json({
      ok: false,
      env: nodeEnv,
      db: "down",
      message: error.message,
    });
  }
});

app.get("/", (_req, res) => {
  res.json({
    service: "KLWave website backend",
    status: "ready",
  });
});

app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
  const { yougileApiKey, yougileCrmColumnId } = require("./config/env");

  if (yougileApiKey && yougileCrmColumnId) {
    console.log("[yougile] Создание задач в CRM включено.");
  } else if (yougileApiKey && !yougileCrmColumnId) {
    console.warn("[yougile] YOUGILE_CRM_COLUMN_ID пуст — карточки в доску не создаются.");
  } else if (!yougileApiKey && yougileCrmColumnId) {
    console.warn("[yougile] YOUGILE_API_KEY пуст — CRM не сможет создать задачу.");
  }
});

warmUpCoefficientsCache().catch((err) => {
  console.error(
    "[startup] Не удалось загрузить коэффициенты из Excel:",
    err.message,
  );
});
