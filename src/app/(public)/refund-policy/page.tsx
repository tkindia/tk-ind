import { Container } from "@/components/layout";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description: "TalkIndia's refund and cancellation policy for therapy sessions and consultations.",
};

export default function RefundPolicyPage() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold text-text sm:text-4xl">Refund & Cancellation Policy</h1>
          <p className="mt-3 text-sm text-text-secondary">Last updated: July 2026</p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-text-secondary">
            <section>
              <h2 className="text-lg font-semibold text-text">1. Overview</h2>
              <p className="mt-3">
                At TalkIndia (operated by TALKINDIA- THERAPY HEALS PRIVATE LIMITED, CIN: U86909DC2026PTC473212), 
                we understand that plans change. This policy outlines our refund and cancellation terms for 
                therapy consultations booked through our platform.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">2. Cancellation by Patient</h2>
              <div className="mt-3 space-y-3">
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-medium text-text">More than 24 hours before the session</p>
                  <p className="mt-1">Full refund will be processed within 5-7 business days to the original payment method.</p>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-medium text-text">Between 12-24 hours before the session</p>
                  <p className="mt-1">50% refund will be processed. The remaining 50% is retained as a cancellation fee to compensate the therapist for the reserved time.</p>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-medium text-text">Less than 12 hours before the session</p>
                  <p className="mt-1">No refund is applicable. The session fee is non-refundable at this stage.</p>
                </div>
                <div className="rounded-lg border border-border bg-surface p-4">
                  <p className="font-medium text-text">No-show (missed appointment)</p>
                  <p className="mt-1">If a patient does not attend a confirmed session without prior cancellation, no refund will be issued.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">3. Cancellation by Therapist</h2>
              <p className="mt-3">
                If a therapist cancels a confirmed session for any reason, the patient will receive a full refund 
                within 5-7 business days. The patient may also choose to reschedule with the same therapist or 
                book with another professional at no additional cost.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">4. Rescheduling</h2>
              <p className="mt-3">
                Sessions may be rescheduled free of charge up to 24 hours before the scheduled appointment. 
                Rescheduling requests made within 24 hours of the session will be treated as a cancellation 
                and the applicable cancellation policy will apply.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">5. Technical Issues</h2>
              <p className="mt-3">
                If a session cannot be completed due to technical issues on TalkIndia&apos;s platform 
                (not related to the patient&apos;s internet connection or device), we will offer either a 
                full reschedule at no charge or a complete refund, at the patient&apos;s discretion.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">6. Refund Process</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>Refunds are processed to the original payment method (UPI, credit/debit card, or net banking).</li>
                <li>Processing time: 5-7 business days from the date of cancellation approval.</li>
                <li>Patients will receive an email confirmation once the refund has been initiated.</li>
                <li>Bank processing times may vary; please allow additional time for the refund to reflect in your account.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">7. How to Request a Cancellation or Refund</h2>
              <p className="mt-3">
                Patients can cancel appointments directly from their dashboard. For refund-related queries, 
                please contact us at:
              </p>
              <ul className="mt-3 space-y-1">
                <li>Email: <a href="mailto:support@talkindia.in" className="text-primary hover:underline">support@talkindia.in</a></li>
                <li>Phone: <a href="tel:+919152987821" className="text-primary hover:underline">+91 91529 87821</a></li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">8. Exceptions</h2>
              <p className="mt-3">
                TalkIndia reserves the right to make exceptions to this policy on a case-by-case basis, 
                particularly in situations involving documented medical emergencies, natural disasters, 
                or other extraordinary circumstances. Such exceptions are at the sole discretion of TalkIndia.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-text">9. Changes to This Policy</h2>
              <p className="mt-3">
                TalkIndia may update this refund and cancellation policy from time to time. Any changes will 
                be posted on this page with an updated revision date. Continued use of the platform after 
                changes constitutes acceptance of the revised policy.
              </p>
            </section>

            <section className="rounded-xl border border-border bg-surface p-5">
              <p className="text-xs font-medium text-text">Company Information</p>
              <p className="mt-2 text-xs text-muted">
                TALKINDIA- THERAPY HEALS PRIVATE LIMITED<br />
                CIN: U86909DC2026PTC473212<br />
                Registered Office: New Delhi, Delhi, India<br />
                Email: support@talkindia.in
              </p>
            </section>
          </div>
        </div>
      </Container>
    </section>
  );
}
