#!/usr/bin/env python3
import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By

class SmokeTest(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get("http://localhost:5173")

    def test_homepage_loads(self):
        self.assertIn("Chocolate Boutique", self.driver.title)

    def test_hero_section_present(self):
        hero = self.driver.find_element(By.CLASS_NAME, "hero")
        self.assertIsNotNone(hero)

    def test_product_catalog_present(self):
        catalog = self.driver.find_element(By.CLASS_NAME, "product-catalog")
        self.assertIsNotNone(catalog)

    def tearDown(self):
        self.driver.quit()

if __name__ == "__main__":
    unittest.main()
# Add responsive design checks
import pytest
from selenium import webdriver

@pytest.fixture
def browser():
    driver = webdriver.Chrome()
    yield driver
    driver.quit()

def test_responsive_design(browser):
    browser.set_window_size(320, 568)  # iPhone 5/SE
    browser.get('http://localhost:5173')
    assert browser.title == 'Chocolate Boutique'

    browser.set_window_size(768, 1024)  # iPad
    browser.get('http://localhost:5173')
    assert browser.title == 'Chocolate Boutique'

    browser.set_window_size(1920, 1080)  # Desktop
    browser.get('http://localhost:5173')
    assert browser.title == 'Chocolate Boutique'
