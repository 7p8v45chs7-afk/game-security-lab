const express = require('express');



const app = express();



const port = process.env.PORT || 3000;



// Health check endpoint

app.get('/health', (req, res) => {

  res.json({

    status: 'ok',

    service: 'game-security-api',

    lab: 'lab02'

  });

});



// Start the server only when executed directly

if (require.main === module) {

  app.listen(port, () => {

    console.log(`game-security-api listening on port ${port}`);

  });

}



// Export Express app for testing

module.exports = app;
