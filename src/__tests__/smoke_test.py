import unittest
from selenium import webdriver
from selenium.webdriver.common.by import By

class TestResponsive(unittest.TestCase):
    def setUp(self):
        self.driver = webdriver.Chrome()
        self.driver.get('http://localhost:5173')

    def test_responsive_layout(self):
        # Test desktop view
        self.driver.set_window_size(1920, 1080)
        header = self.driver.find_element(By.TAG_NAME, 'header')
        self.assertTrue(header.is_displayed())

        # Test tablet view
        self.driver.set_window_size(768, 1024)
        header = self.driver.find_element(By.TAG_NAME, 'header')
        self.assertTrue(header.is_displayed())

        # Test mobile view
        self.driver.set_window_size(375, 667)
        header = self.driver.find_element(By.TAG_NAME, 'header')
        self.assertTrue(header.is_displayed())

    def tearDown(self):
        self.driver.quit()

if __name__ == '__main__':
    unittest.main()
