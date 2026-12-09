const config = {
  address: "localhost",
  port: 8080,
  language: "en",
  logLevel: ["INFO", "LOG", "WARN", "ERROR"],
  modules: [
    {
      module: "MMM-LogExt",
      config: {
        notificationMonitor: (notification, payload, senderName) => {
          return `${senderName || "system"}: ${notification}`;
        }
      }
    },
    {
      module: "clock",
      position: "middle_center",
      config: {
        displaySeconds: false
      }
    }
  ]
};

module.exports = config;
