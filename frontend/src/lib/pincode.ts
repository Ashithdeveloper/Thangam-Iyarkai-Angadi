import { PincodeRule, StoreSettings } from '@/types/store';

export interface PincodeValidationResult {
  isValidFormat: boolean;
  isServiceable: boolean;
  codEligible: boolean;
  shippingCharge: number;
  freeShippingAbove: number;
  estimatedDays: string;
  city?: string;
  state?: string;
  message: string;
}

export function evaluatePincode(
  rawPincode: string,
  subtotal: number,
  rules: PincodeRule[],
  settings: StoreSettings
): PincodeValidationResult {
  const cleaned = rawPincode.trim();
  if (!/^\d{6}$/.test(cleaned)) {
    return {
      isValidFormat: false,
      isServiceable: false,
      codEligible: false,
      shippingCharge: settings.defaultShippingCharge,
      freeShippingAbove: settings.freeShippingThreshold,
      estimatedDays: '3-6 business days',
      message: 'Please enter a valid 6-digit Indian pincode.',
    };
  }

  const matched = rules.find((rule) => rule.pincode === cleaned);

  if (matched) {
    if (!matched.isServiceable) {
      return {
        isValidFormat: true,
        isServiceable: false,
        codEligible: false,
        shippingCharge: 0,
        freeShippingAbove: matched.freeShippingAbove,
        estimatedDays: 'Unavailable',
        city: matched.city,
        state: matched.state,
        message: `Delivery is currently paused for ${matched.city} (${cleaned}).`,
      };
    }

    const qualifiesFree = subtotal >= matched.freeShippingAbove;
    const codEligible = settings.codGloballyEnabled && matched.codEligible;

    return {
      isValidFormat: true,
      isServiceable: true,
      codEligible,
      shippingCharge: qualifiesFree ? 0 : matched.shippingCharge,
      freeShippingAbove: matched.freeShippingAbove,
      estimatedDays: matched.estimatedDays,
      city: matched.city,
      state: matched.state,
      message: codEligible
        ? `Deliverable to ${matched.city}, ${matched.state} in ${matched.estimatedDays}. COD & Razorpay available.`
        : `Deliverable to ${matched.city}, ${matched.state} in ${matched.estimatedDays}. Prepaid (Razorpay) only — COD not enabled for this pincode.`,
    };
  }

  // Fallback for unconfigured Indian pincodes: serviceable via standard courier, prepaid only (COD strictly admin-configured)
  const qualifiesFree = subtotal >= settings.freeShippingThreshold;
  return {
    isValidFormat: true,
    isServiceable: true,
    codEligible: false,
    shippingCharge: qualifiesFree ? 0 : settings.defaultShippingCharge,
    freeShippingAbove: settings.freeShippingThreshold,
    estimatedDays: '4-7 business days',
    message:
      'Standard All-India delivery available (4-7 business days). Cash on Delivery is only offered on admin-verified pincodes.',
  };
}
