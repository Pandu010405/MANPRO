from datetime import date


def validate_measurement_input(weight_kg, height_cm, age=None, measurement_date=None):
    """Validate biometric measurement inputs and return parsed values or raise ValueError."""
    try:
        weight = float(weight_kg)
        height = float(height_cm)
    except (TypeError, ValueError):
        raise ValueError("Berat badan dan tinggi badan harus berupa angka yang valid.")

    if weight <= 0 or weight > 350:
        raise ValueError("Berat badan harus berada di antara 1 hingga 350 kg.")
    if height < 50 or height > 260:
        raise ValueError("Tinggi badan harus berada di antara 50 hingga 260 cm.")

    parsed_age = None
    if age is not None and age != "":
        try:
            parsed_age = int(age)
        except (TypeError, ValueError):
            raise ValueError("Usia harus berupa bilangan bulat.")
        if parsed_age < 5 or parsed_age > 120:
            raise ValueError("Usia harus berada di antara 5 hingga 120 tahun.")

    if measurement_date:
        try:
            parsed_date = date.fromisoformat(str(measurement_date))
        except ValueError:
            raise ValueError("Format tanggal pengukuran harus YYYY-MM-DD.")
    else:
        parsed_date = date.today()

    return {
        "weight_kg": round(weight, 2),
        "height_cm": round(height, 2),
        "age": parsed_age,
        "measurement_date": parsed_date.isoformat(),
    }


def classify_bmi(bmi_value):
    """Classify BMI value into standard categories matching the FitTrack UI."""
    if bmi_value < 18.5:
        return "Kurang"
    if bmi_value < 25.0:
        return "Normal"
    if bmi_value < 30.0:
        return "Berlebih"
    return "Obesitas"


def calculate_bmi(weight_kg, height_cm):
    """Calculate BMI and ideal weight range from weight (kg) and height (cm)."""
    height_m = height_cm / 100.0
    bmi_value = round(weight_kg / (height_m ** 2), 1)
    category = classify_bmi(bmi_value)

    ideal_min = round(18.5 * (height_m ** 2), 1)
    ideal_max = round(24.9 * (height_m ** 2), 1)

    return {
        "bmi": bmi_value,
        "bmi_category": category,
        "ideal_weight_range": {
            "min": ideal_min,
            "max": ideal_max,
        },
    }
