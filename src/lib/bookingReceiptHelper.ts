import type { CustomerBookingItem, VerifyBookingPaymentResponse } from '@/api/customerParking.api';

/**
 * Builds the Initial Booking & Payment Receipt strictly from the initial booking payment.
 * Unpaid overstay charges are never included as paid on the initial booking receipt.
 */
export function buildReceiptConfirmationFromBooking(
  booking: CustomerBookingItem,
  customerUser?: {
    fullName?: string | null;
    email?: string | null;
    mobileNumber?: string | null;
  } | null,
): VerifyBookingPaymentResponse | null {
  if (!booking.payment) return null;

  const paymentStatusNormalized: 'SUCCESSFUL' | 'REFUNDED' | 'FAILED' =
    booking.payment.paymentStatus === 'REFUNDED'
      ? 'REFUNDED'
      : booking.payment.paymentStatus === 'SUCCESSFUL'
        ? 'SUCCESSFUL'
        : 'FAILED';

  const initialPaidAmount =
    booking.payment.amount > 0
      ? booking.payment.amount
      : booking.baseAmount + (booking.platformBookingFee ?? 0);

  return {
    receiptType: 'BOOKING',
    bookingStatus:
      booking.bookingStatus === 'Cancelled' || booking.bookingStatus === 'No Show'
        ? 'Cancelled'
        : 'Confirmed',
    bookingReference: booking.bookingReference,
    bookingId: booking.bookingId,
    qrCode: booking.qrCode,
    paymentReference: booking.payment.paymentReference,
    paymentStatus: paymentStatusNormalized,
    transactionId: booking.payment.transactionId,
    message: `Official initial booking receipt for ${booking.bookingReference}`,
    customerDetails: {
      fullName: customerUser?.fullName || 'Valued Customer',
      email: customerUser?.email || '',
      mobileNumber: customerUser?.mobileNumber || '',
    },
    paymentDetails: {
      paymentReference: booking.payment.paymentReference,
      paymentMethod: booking.payment.paymentMethod,
      paymentStatus: paymentStatusNormalized,
      paymentDate: booking.payment.paymentDate || booking.createdAt,
      razorpayOrderId: booking.payment.razorpayOrderId || 'N/A',
      razorpayPaymentId: booking.payment.razorpayPaymentId || 'N/A',
      paymentVerificationReference:
        booking.payment.transactionId || booking.payment.paymentReference,
    },
    bookingDetails: {
      facilityName: booking.parkingName,
      address: booking.parkingAddress,
      floorName: booking.floor.floorName,
      zoneName: booking.zone.zoneName,
      zoneCode: booking.zone.zoneCode,
      slotNumber: booking.currentSlot.slotNumber,
      slotLabel: booking.currentSlot.slotLabel,
      vehicleNumber: booking.vehicle.vehicleNumber,
      vehicleType: booking.vehicle.vehicleType,
      vehicleBrand: booking.vehicle.vehicleBrand,
      vehicleModel: booking.vehicle.vehicleModel,
      bookingType: booking.bookingType,
      scheduledEntryTime: booking.scheduledEntryTime,
      scheduledExitTime: booking.scheduledExitTime,
      gracePeriodMinutes: booking.gracePeriodMinutes,
      bookingDurationMinutes: booking.bookingDurationMinutes,
      parkingRateAtBooking: booking.parkingRateAtBooking,
      baseAmount: booking.baseAmount,
      platformBookingFee: booking.platformBookingFee ?? 0,
      taxes: 0,
      discountAmount: 0,
      additionalCharges: 0,
      totalAmount: initialPaidAmount,
    },
  };
}

/**
 * Builds a separate Overstay Settlement Receipt strictly after an overstay payment succeeds.
 */
export function buildOverstayReceiptFromBooking(
  booking: CustomerBookingItem,
  customerUser?: {
    fullName?: string | null;
    email?: string | null;
    mobileNumber?: string | null;
  } | null,
): VerifyBookingPaymentResponse | null {
  const ovPay = booking.overstay?.overstayPayment;
  if (booking.overstay?.additionalChargePaymentStatus !== 'PAID' || !ovPay) {
    return null;
  }

  return {
    receiptType: 'OVERSTAY',
    bookingStatus: 'Confirmed',
    bookingReference: booking.bookingReference,
    bookingId: booking.bookingId,
    qrCode: booking.qrCode,
    paymentReference: ovPay.paymentReference,
    paymentStatus: ovPay.paymentStatus,
    transactionId: ovPay.transactionId,
    message: `Official overstay settlement receipt for ${booking.bookingReference}`,
    customerDetails: {
      fullName: customerUser?.fullName || 'Valued Customer',
      email: customerUser?.email || '',
      mobileNumber: customerUser?.mobileNumber || '',
    },
    paymentDetails: {
      paymentReference: ovPay.paymentReference,
      paymentMethod: ovPay.paymentMethod,
      paymentStatus: ovPay.paymentStatus,
      paymentDate: ovPay.paymentDate || booking.updatedAt,
      razorpayOrderId: ovPay.razorpayOrderId || 'N/A',
      razorpayPaymentId: ovPay.razorpayPaymentId || 'N/A',
      paymentVerificationReference: ovPay.transactionId || ovPay.paymentReference,
    },
    bookingDetails: {
      facilityName: booking.parkingName,
      address: booking.parkingAddress,
      floorName: booking.floor.floorName,
      zoneName: booking.zone.zoneName,
      zoneCode: booking.zone.zoneCode,
      slotNumber: booking.currentSlot.slotNumber,
      slotLabel: booking.currentSlot.slotLabel,
      vehicleNumber: booking.vehicle.vehicleNumber,
      vehicleType: booking.vehicle.vehicleType,
      vehicleBrand: booking.vehicle.vehicleBrand,
      vehicleModel: booking.vehicle.vehicleModel,
      bookingType: booking.bookingType,
      scheduledEntryTime: booking.scheduledEntryTime,
      scheduledExitTime: booking.scheduledExitTime,
      gracePeriodMinutes: booking.gracePeriodMinutes,
      bookingDurationMinutes: booking.bookingDurationMinutes,
      parkingRateAtBooking: booking.overstayRateAtBooking || booking.parkingRateAtBooking,
      baseAmount: 0,
      platformBookingFee: 0,
      taxes: 0,
      discountAmount: 0,
      additionalCharges: ovPay.amount,
      totalAmount: ovPay.amount,
    },
    overstayDetails: {
      overstayDurationMinutes: booking.overstay.overstayDurationMinutes,
      overstayRateAtBooking: booking.overstayRateAtBooking || booking.parkingRateAtBooking,
      overstayCharge: ovPay.amount,
    },
  };
}
