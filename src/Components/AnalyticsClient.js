// import {useState, useEffect} from "react";


const analyticsAdmin = require('@google-analytics/admin');

async function main() {
  // Instantiates a client using default credentials.
  // TODO(developer): uncomment and use the following line in order to
  //  manually set the path to the service account JSON file instead of
  //  using the value from the GOOGLE_APPLICATION_CREDENTIALS environment
  //  variable.
  const analyticsAdminClient = new analyticsAdmin.AnalyticsAdminServiceClient(
      {keyFilename: "storage/credentials.json"});
  // const analyticsAdminClient = new analyticsAdmin.AnalyticsAdminServiceClient();

  // Calls listAccounts() method of the Google Analytics Admin API and prints
  // the response fore each account.
  const [accounts] = await analyticsAdminClient.listAccounts();

  console.log('Accounts:');
  accounts.forEach(account => {
    console.log(account);
  });
}
export function runClient() {
    main(...process.argv.slice(2)).catch(err => {
    console.error(err.message);
    process.exitCode = 1;
    });
    process.on('unhandledRejection', err => {
    console.error(err.message);
    process.exitCode = 1;
    });
}

