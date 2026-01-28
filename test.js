const { Builder, By, until } = require('selenium-webdriver');

async function loginTest() {
  const chrome = require('selenium-webdriver/chrome');

let options = new chrome.Options();
options.addArguments('--headless');
options.addArguments('--no-sandbox');
options.addArguments('--disable-dev-shm-usage');

let driver = await new Builder()
  .forBrowser('chrome')
  .setChromeOptions(options)
  .build();


  try {
    // ouvrir la page login
    await driver.get('https://the-internet.herokuapp.com/login');

    // écrire username
    await driver.findElement(By.id('username')).sendKeys('tomsmith');

    // écrire password
    await driver.findElement(By.id('password')).sendKeys('SuperSecretPassword!');

    // cliquer login
    await driver.findElement(By.css('button[type="submit"]')).click();

    // attendre le message
    let message = await driver.wait(
      until.elementLocated(By.id('flash')),
      5000
    );

    let text = await message.getText();

    // vérifier le message
    if (text.includes('You logged into a secure area')) {
      console.log('✅ TEST RÉUSSI : Connexion OK');
    } else {
      console.log('❌ TEST ÉCHOUÉ');
    }

    await driver.sleep(3000);

  } catch (error) {
    console.log('❌ ERREUR DANS LE TEST');
  } finally {
    await driver.quit();
  }
}

loginTest();
