import { Stripe, loadStripe } from '@stripe/stripe-js'

let stripePromise

const initializeStripe = async () => {
    if (!stripePromise) {
        stripePromise = await loadStripe("REMOVED")
    }
    return stripePromise
}

export default initializeStripe