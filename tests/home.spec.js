import { test, expect } from '@playwright/test';

test.describe('Eagle Dome Landing Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('https://eagle-dom-landing-page.vercel.app/');
  });

  // HERO SECTION
  test('should display the main hero section', async ({ page }) => {
    const hero = page.locator('text=Authentic Sri Lankan Soul').first();
    await hero.waitFor({ state: 'visible', timeout: 10000 });
    await expect(hero).toBeVisible();
  });

  // NAVIGATION MENU
  test('should have visible navigation menu items', async ({ page }) => {
    const menuItems = ['Home', 'Food', 'Rooms', 'Events', 'Offers', 'My Orders', 'My Bookings', 'Cart'];
    for (const item of menuItems) {
      const navLink = page.getByRole('link', { name: item }).first();
      await navLink.waitFor({ state: 'visible', timeout: 10000 });
      await expect(navLink).toBeVisible();
    }
  });

  // EXPLORE OFFERS → ORDER FOOD
  test('should allow clicking "Explore Offers" button', async ({ page }) => {
    const exploreBtn = page.getByRole('link', { name: 'Explore Offers' }).first();
    await exploreBtn.waitFor({ state: 'visible', timeout: 10000 });
    await expect(exploreBtn).toBeVisible();
    await exploreBtn.click();

    // Wait for the "Order Food" button that appears after clicking
    const orderFoodBtn = page.getByRole('link', { name: 'Order Food' }).first();
    await orderFoodBtn.waitFor({ state: 'visible', timeout: 10000 });
    await expect(orderFoodBtn).toBeVisible();
  });

  // FEATURED FOOD ITEMS
  test('should display featured food items', async ({ page }) => {
    const foodItems = ['Chicken Briyani', 'Grill chicken', 'Spicy Chicken Pizza', 'mix kottu'];
    for (const food of foodItems) {
      const foodLocator = page.locator(`text=${food}`).first();
      await foodLocator.waitFor({ state: 'visible', timeout: 10000 });
      await expect(foodLocator).toBeVisible();
    }
  });

  // FEATURED ROOMS
  test('should display featured rooms', async ({ page }) => {
    const roomTitles = ['suite 109', 'suite 102', 'presidential VIP-101'];
    for (const room of roomTitles) {
      const roomLocator = page.locator(`text=${room}`).first();
      await roomLocator.waitFor({ state: 'visible', timeout: 10000 });
      await expect(roomLocator).toBeVisible();
    }
  });

  // EVENTS SECTION
  test('should display event sections', async ({ page }) => {
    const events = ['drink party', 'Birthday celebration', 'business conferences'];
    for (const event of events) {
      const eventLocator = page.locator(`text=${event}`).first();
      await eventLocator.waitFor({ state: 'visible', timeout: 10000 });
      await expect(eventLocator).toBeVisible();
    }
  });

  // LIVE DEALS / OFFERS
  test('should display live deals', async ({ page }) => {
    const deals = ['test1', 'Discount Optimized']; // Update with currently visible live deals
    for (const deal of deals) {
      const dealLocator = page.locator(`text=${deal}`).first();
      await dealLocator.waitFor({ state: 'visible', timeout: 15000 }); // extra wait in case deals load slowly
      await expect(dealLocator).toBeVisible();
    }
  });

  // FOOTER CONTACT INFO
  test('should check footer contact info', async ({ page }) => {
    const contacts = [
      '011 236 76 56',
      '076 121 23 22',
      'info@eagledome.com',
      'reservations@eagledome.com',
      '30/1 Hampden'
    ];
    for (const contact of contacts) {
      const contactLocator = page.locator(`text=${contact}`).first();
      await contactLocator.waitFor({ state: 'visible', timeout: 10000 });
      await expect(contactLocator).toBeVisible();
    }
  });

  // OPENING HOURS
  test('should display opening hours', async ({ page }) => {
    const hours = ['Mon-Sun: 11:00 AM - 11:00 PM', 'Friday Special: Open until 12:00 AM'];
    for (const hour of hours) {
      const hourLocator = page.locator(`text=${hour}`).first();
      await hourLocator.waitFor({ state: 'visible', timeout: 10000 });
      await expect(hourLocator).toBeVisible();
    }
  });

});