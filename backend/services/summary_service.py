def build_dashboard_summary(measurements):
    """Build dashboard summary metrics from measurements ordered ascending by date."""
    if not measurements:
        return {
            "has_data": False,
            "initial_weight": None,
            "latest_weight": None,
            "weight_diff": None,
            "latest_height_cm": None,
            "latest_bmi": None,
            "latest_bmi_category": None,
            "total_records": 0,
        }

    first_record = measurements[0]
    latest_record = measurements[-1]

    initial_weight = float(first_record["weight_kg"])
    latest_weight = float(latest_record["weight_kg"])
    weight_diff = round(latest_weight - initial_weight, 2)

    return {
        "has_data": True,
        "initial_weight": initial_weight,
        "latest_weight": latest_weight,
        "weight_diff": weight_diff,
        "latest_height_cm": float(latest_record["height_cm"]),
        "latest_bmi": float(latest_record["bmi"]),
        "latest_bmi_category": latest_record["bmi_category"],
        "latest_date": str(latest_record["measurement_date"]),
        "total_records": len(measurements),
    }
