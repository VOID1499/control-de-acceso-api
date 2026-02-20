module.exports = ({ env }) => ({
    // ...
    "users-permissions": {
      config: {

        //configuracion de registro de usuarios
        register: {
          allowedFields: ["nombres","apellidos","rut","dni","pasaporte"],
        },

      },
    },
    


    // ...
    email: {
        config: {
        provider: 'amazon-ses',
        providerOptions: {
            key: env('AWS_SES_KEY'),
            secret: env('AWS_SES_SECRET'),
            amazon: `https://email.${env('AWS_SES_REGION')}.amazonaws.com`,
        },
        settings: {
            defaultFrom: 'Erick Olivares <erick.olivares.gonzalez@gmail.com>',
            defaultReplyTo: 'Erick Olivares <erick.olivares.gonzalez@gmail.com>',
        },
        },
    },
 
  });