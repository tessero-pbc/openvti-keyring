# Privacy Notice (Tessero Keyring demonstration app)

> **DRAFT FOR COUNSEL REVIEW. Not legal advice.**
> **Status / open items:** Art. 13-style draft. Open: publication date, whether production matches this text (A4, A8, the 30-day idle and log periods, hosting), transfer mechanism and representatives (counsel Q5, Q7), legal bases (counsel Q3). Steps C and D have shipped in the app; the push sentences depend on the gateway version and idle setting deployed, which stay `[to verify at publication]`. Field-level detail and evidence are in `data-map-and-retention.md`.

**Last updated:** `[date of publication]`. **Applies to:** the Tessero Keyring app and the relay servers Tessero PBC operates for it.

## 1. Who is responsible

Tessero PBC, Inc., a Delaware public benefit corporation headquartered in California, is the controller of the data described in sections 3 and 4. Contact: privacy@tessero.network. EU/UK representative: none appointed, because the app is not offered or marketed in the EU or UK `[Assumption A3; to verify with counsel]`. Data protection officer: none appointed `[counsel Q6]`.

## 2. What this app is

A demonstration reference app (see the Terms of Use). Your chats, contacts and credentials are stored on your phone, not with us. We operate two services that your phone may talk to: a **message relay** (a mailbox that holds encrypted messages until your phone collects them) and, if you turn on notifications, a **push gateway** (which asks Apple or Google to wake your phone). We do not operate your personal agent (VTA), which you choose, or room hosts, unless we say so.

## 3. What the relay sees

Messages are end-to-end encrypted. The relay cannot read them. It can see:

| Data | Why | How long |
|---|---|---|
| Your messaging address (a DID, a pseudonymous identifier) and a session record | To sign you in and deliver mail | Account until you delete it or it is removed as dormant `[dormant period: set in step E]`; session records expire after 24 hours (refresh token) |
| The encrypted message, its recipient's address, timestamps and size | To deliver it | Up to 7 days if not delivered; removed when your phone acknowledges receipt `[to verify against production]` |
| Your IP address | Inherent to a network connection | Not written to our logs at the default level `[to verify]`; the proxy keeps no access log; held in memory by the rate limiter |
| Operational logs (structured, warn level or above after step E) | Security and fault finding | 30 days |

## 4. What the push gateway sees (only if you turn on notifications)

Your push token from Apple or Google, a random handle we create for it, which agent may trigger a wake, and when it was registered. The token is stored unencrypted on the gateway's disk, which has restricted file permissions `[disk encryption: to verify]`. Notifications carry no message content. Retention: 30 days without activity. When you switch notifications off or wipe the app, the app asks the gateway to delete every token and handle it holds for you; when you remove an agent from the app, it asks for the one kept for that agent. This works only where the gateway runs a version that supports it `[to verify at publication: deployed gateway version]`, and only if your phone can reach the gateway at that moment. Otherwise, or if you just uninstall the app, the registration stays until the gateway drops it after 30 days without activity `[to verify at publication: GATEWAY_IDLE_TTL_SECS]`. Apple and Google learn that a notification for this app was sent to your device at a certain time.

## 5. What we do not collect

No name, phone number or email address is needed to use the app. The app does not include an analytics service `[to verify at publication; plan §7.2]`, and does not use your location or record audio. We do not sell data and do not use it for advertising.

## 6. Why we may use it (legal bases) `[for counsel]`

- Relaying your messages and keeping your mailbox: performance of the service you asked for (Art. 6(1)(b) GDPR).
- Security logs and abuse prevention: legitimate interests (Art. 6(1)(f)); the balancing note is in `records-of-processing-and-dpia-screening.md`.
- Push token: storing it is strictly necessary to deliver the notification you enabled (ePrivacy Art. 5(3) exemption), with the operating-system permission as your choice.
- The tap that acknowledges the first-run notice is not consent in the GDPR sense; it records that you were told.

## 7. Who receives data

Apple (APNs) and Google (FCM) for push; our hosting provider Amazon Web Services as a processor; the people you message. If you turn on hardware attestation, each relationship credential you issue also carries a block of evidence that the people you exchange credentials with (and a witness, in a witnessed exchange) keep: your phone's platform (iOS or Android); whether you approved with a biometric (and which) or the device passcode; the public key of a signing key held in your phone's secure hardware; and the certificate chain Apple or Google issued for that key, which on Android can include app, operating-system and security-patch details. The same key is used for every relationship, so people you exchange credentials with can tell they dealt with the same phone. The key is deleted when you wipe the app; we cannot recall evidence others already hold. We disclose to authorities only under the policy in `law-enforcement-requests-policy.md`, and can produce very little (that file lists it).

## 8. Transfers

The relay and gateway are hosted by Amazon Web Services in US East (N. Virginia). Apple and Google process push data in their own locations. Where data leaves the UK or EU we rely on `[Data Privacy Framework certification and/or standard contractual clauses; to be confirmed, counsel Q7]`.

## 9. Your rights, and how to use them

Access, correction, erasure, restriction, objection and portability apply where we can identify you. We hold no name or email, so we can identify you only by what the app can prove: control of your messaging address. For that reason the main route is in the app:

- **Delete my data on the relay** (Settings) removes your mailbox and the messages waiting for you or sent by you from the relay. After it, your existing contacts cannot reach you through the app until you connect again.
- Switching off notifications, wiping the app or removing an agent asks the push gateway to remove the matching push registration, where the deployed gateway supports it `[to verify at publication: deployed gateway version]`. If it could not be asked, it is removed after 30 days without activity `[to verify at publication: GATEWAY_IDLE_TTL_SECS]`.
- To ask what we hold about an address, write to privacy@tessero.network, quoting the address; we can act on it only if you can prove control of that address `[mechanism to be designed; plan Q4]`.

Deleting does not remove copies already delivered to other people's phones or queues. Your address can sign up again unless we block it. You can complain to your data protection authority; in the UK, the ICO.

## 10. Children

The app is for people 18 and over (`children-and-age-policy.md`). We do not knowingly keep data from younger children and delete it when we learn of it.

## 11. Security

Messages are encrypted end to end; connections use TLS; access to servers is limited to named operators (`security-programme.md`). If a breach affects you we will tell you in the app or by an app update (`breach-runbook.md`).

## 12. Changes

Material changes are shown in the app or by an app update. The pilot ends on December 31, 2027, unless we extend it and tell you in the app or by an app update. When it ends, relay and gateway data are deleted.
