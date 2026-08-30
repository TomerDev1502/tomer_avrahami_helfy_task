A. UI Problems

Security:
1. Missing CVV/CVC field. Remote card transactions require the security code. Without it, payment processors will decline the charge and fraud checks are weaker because the issuer cannot verify that the shopper has the physical card.
2. Card number stays fully visible. The mockup shows a plain input with no masking after entry. The full PAN should be hidden (for example show only the last 4 digits) so it is not exposed on screen to people nearby or on shared/support screens.
3. Card data is collected on the merchant page itself. For PCI, the card number should be entered in a hosted field or payment iframe so the company never touches the raw PAN. A decorative SSL/lock icon on the form is not a substitute for that.
4. Manual card type selection. Users can select VISA while entering a Mastercard number. Card type should auto-detect from the card number to prevent mismatch declines.

Usability:
5. Second address line has no label. There is no placeholder or label to tell the user what it is for.
6. Payment Amount looks editable but isn't. The static value 30.00 has no visual treatment to signal it cannot be changed.
7. "* indicates required information" note is at the bottom. Users fill the form top-down and may not notice it until they hit a validation error.
8. The form includes State or Province, but there is no Country field. For a global SaaS billing flow this can be confusing and may cause address validation issues.

Accessibility / Performance:
9. No progress indicator. Users don't know if this is step 1 of 3 or the final step before charge.
10. Expiration month has no * required marker. Inconsistent with the rest of the form and unclear for assistive tech users.
11. Continue has no loading or disabled state (performance / double-submit). If the payment call is slow, the user can click Continue again and risk two charges. The button should disable on first click and show a processing indicator until the response returns.

===================================================================================================================================================================================================================
B. Sample Test Cases

First test case

Successful payment submission (Happy path)

Steps:
1. Select card type: VISA
2. Enter valid test card number: 4111111111111111
3. Enter First Name: Jane, Last Name: Smith
4. Select Expiration Month: 12, Year: 2027
5. Enter Billing Address, City, State, Postal Code
6. Click Continue once

Expected: User moves to the next billing/confirmation step. Charged amount stays 30.00. No validation errors. A second click on Continue does not create a second request.
-------------------------------------------------------------------------------------------------------
Second test case

Payment blocked when CVV is not collected (most severe bug)

Steps:
1. Fill all visible fields with valid data (card type, card number, name, expiration, billing address)
2. Confirm there is no CVV/CVC field on the form
3. Click Continue

Expected: Payment is not sent to the processor without a security code. User sees an error that CVV is required. No charge is created.
-------------------------------------------------------------------------------------------------------
Third test case

Card type does not match card number

Steps:
1. Select card type: VISA
2. Enter a Mastercard test number (for example 5555555555554444)
3. Fill name, expiration, and billing address
4. Click Continue

Expected: Validation error that the card type does not match the number (or the type is auto-corrected). Form is not submitted with a mismatched type. User remains on the same page.
===================================================================================================================================================================================================================

C. Product Solution for the Most Severe Bug - Missing CVV Field

The CVV/CVC field is absent from the form. Payment processors will decline the transaction, and the issuer cannot confirm the shopper has the physical card.

Solution:
Add a CVV input field next to the Expiration section, since they are related security details the user reads off the physical card at the same time.

Mark it required (*).
Add a tooltip icon that shows where the CVV is located on Visa/Mastercard (back, 3 digits) vs Amex (front, 4 digits).
Limit input to 3-4 digits and mask after entry.
Validate server-side via the payment processor's CVV response codes.
Do not store the CVV after the authorization (PCI).
