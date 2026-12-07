export function normalizeIndianMobile(value) {
  const digits = String(value || "").replace(/\D/g, "");

  const local =
    digits.length === 12 && digits.startsWith("91")
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith("0")
        ? digits.slice(1)
        : digits;

  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

export function formatIndianMobile(local) {
  return local ? `${local.slice(0, 5)} ${local.slice(5)}` : "";
}

export function validateEnquiry(values, allowedServices) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!values.phone.trim()) {
    errors.phone = "Please enter your mobile number.";
  } else if (!normalizeIndianMobile(values.phone)) {
    errors.phone = "Enter a valid 10-digit Indian mobile number.";
  }

  if (!values.service) {
    errors.service = "Please select the service you need.";
  } else if (!allowedServices.includes(values.service)) {
    errors.service = "Please select a valid service.";
  }

  if (!values.location.trim() || values.location.trim().length < 2) {
    errors.location = "Please enter your area or locality.";
  }

  if (values.description.length > 600) {
    errors.description = "Please keep the description under 600 characters.";
  }

  return errors;
}
