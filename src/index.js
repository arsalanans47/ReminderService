const express = require("express");
const bodyParser = require("body-parser");

const { PORT } = require("./config/server-config");

// const { sendBasicEmail } = require('./services/email-service');
const TicketController = require("./controllers/ticket-controller");
const EmailService = require('./services/email-service');

const jobs = require("./utils/job");
const { subscribeMessage, createChannel } = require('./utils/messageQueue')
const { REMINDER_BINDING_KEY } = require('./config/server-config')

const setupAndStartServer = async () => {
  const app = express();
  app.use(bodyParser.json());
  app.use(bodyParser.urlencoded({ extended: true }));

  // const channel = await createChannel();

  app.post("/api/v1/tickets", TicketController.create);

  const channel = await createChannel();
  subscribeMessage(channel, EmailService.subscribeEvents, REMINDER_BINDING_KEY);

  app.listen(PORT, () => {
    console.log(`Reminder Service is running on port ${PORT}`);
    // jobs(); 

    // sendBasicEmail(
    //   'support@admin.com',
    //   'agentans9899@gmail.com',
    //   'This is a test email from Reminder Service',
    //   'Hello, this is a test email sent from the Reminder Service to verify that the email sending functionality is working correctly.'
    // )

    // cron.schedule('* * * * *', () => {
    //   console.log('running a task every minute');
    // });
  });
};

setupAndStartServer();
