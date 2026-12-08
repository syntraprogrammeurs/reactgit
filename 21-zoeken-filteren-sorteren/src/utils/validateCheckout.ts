export type CheckoutForm = {
  fullName: string;
  email: string;
  street: string;
  postalCode: string;
  city: string;
};

export type CheckoutErrors = Partial<Record<keyof CheckoutForm, string>>;

export function validateCheckout(form: CheckoutForm): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = "Vul je voornaam en naam in.";
  }

  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) {
    errors.email = "Vul een geldig e-mailadres in, bijvoorbeeld naam@voorbeeld.be.";
  }

  if (form.street.trim() === "") {
    errors.street = "Vul je straat en huisnummer in.";
  }

  if (!/^\d{4}$/.test(form.postalCode.trim())) {
    errors.postalCode = "Een Belgische postcode bestaat uit 4 cijfers.";
  }

  if (form.city.trim() === "") {
    errors.city = "Vul je gemeente in.";
  }

  return errors;
}
