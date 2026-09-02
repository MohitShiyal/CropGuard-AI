import unittest
from risk_engine import calculate_risk


class TestRiskEngine(unittest.TestCase):

    def test_all_diseases(self):
        diseases = [
            "Bacterial Spot",
            "Early Blight",
            "Healthy",
            "Late Blight",
            "Leaf Mold",
            "Mosaic Virus",
            "Septoria Leaf Spot",
            "Target Spot",
            "Two-Spotted Spider Mite",
            "Yellow Leaf Curl Virus",
        ]

        for disease in diseases:
            result = calculate_risk(
                "Tomato",
                disease,
                25,
                80,
                15
            )

            self.assertIn("level", result)
            self.assertIn("score", result)
            self.assertIn(result["level"], ["Low", "Medium", "High"])
            self.assertTrue(0 <= result["score"] <= 100)

    def test_healthy_crop(self):
        result = calculate_risk(
            "Tomato",
            "Healthy",
            25,
            80,
            15
        )

        self.assertEqual(result["level"], "Low")
        self.assertEqual(result["score"], 0)

    def test_invalid_humidity(self):
        with self.assertRaises(ValueError):
            calculate_risk(
                "Tomato",
                "Early Blight",
                25,
                150,
                15
            )

    def test_negative_rainfall(self):
        with self.assertRaises(ValueError):
            calculate_risk(
                "Tomato",
                "Early Blight",
                25,
                80,
                -5
            )


if __name__ == "__main__":
    unittest.main()