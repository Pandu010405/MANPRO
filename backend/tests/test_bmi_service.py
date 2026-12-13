import unittest
from services.bmi_service import calculate_bmi, classify_bmi, validate_measurement_input
from services.summary_service import build_dashboard_summary


class TestBmiService(unittest.TestCase):
    def test_validate_valid_input(self):
        result = validate_measurement_input("68.5", "175", "28", "2026-12-14")
        self.assertEqual(result["weight_kg"], 68.5)
        self.assertEqual(result["height_cm"], 175.0)
        self.assertEqual(result["age"], 28)
        self.assertEqual(result["measurement_date"], "2026-12-14")

    def test_validate_invalid_weight_raises(self):
        with self.assertRaises(ValueError):
            validate_measurement_input(0, 170)

    def test_classify_bmi_categories(self):
        self.assertEqual(classify_bmi(17.5), "Kurang")
        self.assertEqual(classify_bmi(22.5), "Normal")
        self.assertEqual(classify_bmi(27.0), "Berlebih")
        self.assertEqual(classify_bmi(31.2), "Obesitas")

    def test_calculate_bmi(self):
        result = calculate_bmi(70, 175)
        self.assertEqual(result["bmi"], 22.9)
        self.assertEqual(result["bmi_category"], "Normal")
        self.assertEqual(result["ideal_weight_range"], {"min": 56.7, "max": 76.3})


class TestSummaryService(unittest.TestCase):
    def test_empty_summary(self):
        summary = build_dashboard_summary([])
        self.assertFalse(summary["has_data"])
        self.assertEqual(summary["total_records"], 0)

    def test_summary_progression(self):
        records = [
            {
                "measurement_date": "2026-11-01",
                "weight_kg": 72.0,
                "height_cm": 175.0,
                "bmi": 23.5,
                "bmi_category": "Normal",
            },
            {
                "measurement_date": "2026-12-01",
                "weight_kg": 68.5,
                "height_cm": 175.0,
                "bmi": 22.4,
                "bmi_category": "Normal",
            },
        ]
        summary = build_dashboard_summary(records)
        self.assertTrue(summary["has_data"])
        self.assertEqual(summary["initial_weight"], 72.0)
        self.assertEqual(summary["latest_weight"], 68.5)
        self.assertEqual(summary["weight_diff"], -3.5)
        self.assertEqual(summary["total_records"], 2)


if __name__ == "__main__":
    unittest.main()
