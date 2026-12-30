import { pageMeta } from "@/lib/site"

const title = "PotatoPOS Privacy Policy – MASTEROPS TECHNOLOGIES LTD"

export const metadata = {
  ...pageMeta({
    title,
    description:
      "PotatoPOS Privacy Policy – MASTEROPS TECHNOLOGIES LTD. How we handle personal data in the PotatoPOS Operator, Driver, Kitchen, Kiosk and Collection apps, and how to ask us to delete yours.",
    path: "/privacy",
  }),
  // Skips the "| Potato Master" suffix: the app stores need this page to name the store developer.
  title: { absolute: title },
}

export default function PrivacyPage() {
  return (
    <div className="px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl">
      <h1 className="text-[clamp(2.75rem,7vw,5rem)] leading-none font-extrabold tracking-[-0.025em]">PotatoPOS Privacy Policy</h1>
      <p className="mt-6 border-b-2 border-zinc-900 pb-6 text-zinc-600">Last updated: 30 December 2026</p>
      <div className="prose-pm mt-10">
        <p>
          This privacy policy explains how <strong>MASTEROPS TECHNOLOGIES LTD</strong>{" "}(&quot;MasterOps&quot;, &quot;we&quot;,
          &quot;us&quot;) handles personal data in the PotatoPOS restaurant system: the PotatoPOS website and admin, and these
          apps on Google Play and the App Store:
        </p>
        <ul>
          <li><strong>PotatoPOS Operator</strong> – the till used by restaurant staff</li>
          <li><strong>PotatoPOS Driver</strong> – the app for a restaurant&apos;s delivery drivers</li>
          <li><strong>PotatoPOS Kitchen</strong> – the kitchen order screen</li>
          <li><strong>PotatoPOS Kiosk</strong> – the self-service ordering kiosk</li>
          <li><strong>PotatoPOS Collection</strong> – the order collection screen</li>
        </ul>
        <p>
          MASTEROPS TECHNOLOGIES LTD is a company registered in England and Wales (company number 17260019), registered
          office 99 The Strand, Semington, Trowbridge, England, BA14 6LL. PotatoPOS is a product of MASTEROPS TECHNOLOGIES
          LTD.
        </p>

        <h2>Who is responsible for your data</h2>
        <p>
          PotatoPOS is used by restaurants. When a restaurant uses PotatoPOS to take your order or run its business,{" "}
          <strong>the restaurant is the controller</strong> of that data and decides how it is used, and{" "}
          <strong>we process it on the restaurant&apos;s behalf</strong> as its processor. For our own business data, such as
          the accounts of the restaurants that use PotatoPOS and enquiries sent to us,{" "}
          <strong>MASTEROPS TECHNOLOGIES LTD is the controller</strong>.
        </p>

        <h2>What we collect</h2>
        <p><strong>Restaurant staff (Operator, Kitchen, Collection, Kiosk)</strong></p>
        <ul>
          <li>Name, staff role, sign-in PIN or email, and which device you signed in on</li>
          <li>
            What you do in the till, such as orders taken, payments recorded and shifts opened and closed, so the restaurant
            has an accurate record
          </li>
          <li>
            Each device is paired to one restaurant with a pairing code. The app stores this pairing and your sign-in securely
            on the device
          </li>
        </ul>
        <p><strong>Delivery drivers (Driver)</strong></p>
        <ul>
          <li>Name and the deliveries assigned to you</li>
          <li>
            <strong>Your device&apos;s location, only while the Driver app is open and your shift is running.</strong>{" "}It is
            sent to the restaurant so staff can see where drivers are and choose the nearest one. The app does not collect
            location in the background or after your shift ends. You can refuse or withdraw location permission at any time in
            your phone&apos;s settings, but then the restaurant cannot see your position
          </li>
          <li>
            Route maps are loaded from OpenStreetMap map servers, which receive your device&apos;s IP address and the map area
            being viewed
          </li>
        </ul>
        <p><strong>Restaurant customers (orders taken in the till, kiosk, or online)</strong></p>
        <ul>
          <li>Name, phone number, email address and delivery address, when you give them for an order</li>
          <li>
            What you ordered, allergy notes, and how and when you paid.{" "}
            Card payments are handled by the restaurant&apos;s card terminal provider, and{" "}
            <strong>we never see or store full card numbers</strong>
          </li>
          <li>
            If you join a restaurant&apos;s loyalty scheme: your name, mobile number, email, points balance, and whether you
            agreed to receive SMS messages
          </li>
        </ul>
        <p><strong>Printers and local devices (Operator)</strong></p>
        <ul>
          <li>
            The Operator app uses Bluetooth and the local network{" "}
            <strong>only to find and connect to receipt and kitchen printers</strong>. It does not collect information about
            other nearby devices
          </li>
        </ul>
        <p><strong>What we do not collect</strong></p>
        <ul>
          <li>The apps contain no advertising, do not use the advertising ID, and contain no third-party analytics or tracking.</li>
          <li>We do not sell personal data.</li>
        </ul>

        <h2>Why we use it, and our lawful basis</h2>
        <table>
          <thead><tr><th scope="col">Purpose</th><th scope="col">Lawful basis (UK GDPR)</th></tr></thead>
          <tbody>
            <tr><td>Taking, preparing, delivering and recording orders for the restaurant</td><td>Performance of a contract; the restaurant&apos;s legitimate interests</td></tr>
            <tr><td>Showing a driver&apos;s position to the restaurant during a shift</td><td>The restaurant&apos;s legitimate interests in running deliveries safely and efficiently</td></tr>
            <tr><td>Loyalty schemes and SMS marketing</td><td>Consent, which you can withdraw at any time</td></tr>
            <tr><td>Keeping financial and tax records</td><td>Legal obligation</td></tr>
            <tr><td>Keeping the service secure and fixing faults</td><td>Legitimate interests</td></tr>
          </tbody>
        </table>

        <h2>Who we share it with</h2>
        <ul>
          <li><strong>The restaurant</strong> you are ordering from or working for</li>
          <li>
            <strong>Service providers who run PotatoPOS for us</strong>: hosting by Hostinger, on servers in the
            United Kingdom
          </li>
          <li>
            <strong>OpenStreetMap&apos;s address search (Nominatim)</strong>: we send it customer delivery addresses, to find
            them on the map
          </li>
          <li>
            <strong>The OSRM routing service</strong>: we send it the start and end points of a delivery route, to work out the
            way. The start is the driver&apos;s current location or the restaurant, and the end is the customer&apos;s address
            on the map
          </li>
          <li><strong>Card payment providers</strong> chosen by the restaurant, for card payments</li>
          <li>
            <strong>Delivery platforms</strong> (for example Deliveroo, Just Eat or Uber Eats), only where an order came
            through that platform
          </li>
          <li>Authorities, where the law requires it</li>
        </ul>

        <h2>How long we keep it</h2>
        <ul>
          <li>Order and payment records: 6 years, for tax and accounting</li>
          <li>Driver location: only the latest position is kept; it is replaced by the next one and is not kept as a history</li>
          <li>Loyalty data: until you leave the scheme or the restaurant closes its account</li>
          <li>Staff accounts: until the restaurant removes the staff member, then 30 days</li>
          <li>
            When a restaurant stops using PotatoPOS, we delete its data within 90 days unless the law
            requires us to keep it
          </li>
        </ul>

        <h2>How we protect it</h2>
        <p>
          Data is sent over encrypted connections (HTTPS). Sign-in details are kept in the device&apos;s secure storage, and
          access to restaurant data is limited to that restaurant&apos;s paired devices and staff.
        </p>

        <h2>Your rights</h2>
        <p>
          Under UK GDPR you can ask to see, correct, delete or move your data, object to or restrict how it is used, and
          withdraw consent at any time. If your data was collected by a restaurant, you can contact the restaurant directly or
          contact us and we will pass your request to it.
        </p>
        <p>
          <strong>To delete your data</strong>, email <a href="mailto:support@potatopos.com">support@potatopos.com</a>{" "}with your name and the
          restaurant&apos;s name. We will respond within one month.
        </p>
        <p>
          You can also complain to the UK Information Commissioner&apos;s Office (<a href="https://ico.org.uk">ico.org.uk</a>).
        </p>

        <h2>Children</h2>
        <p>PotatoPOS is a business tool and is not directed at children under 13.</p>

        <h2>Changes to this policy</h2>
        <p>We will update the date above when this policy changes, and tell restaurants about significant changes.</p>

        <h2>Contact</h2>
        <p>
          MASTEROPS TECHNOLOGIES LTD
          <br />
          99 The Strand, Semington, Trowbridge, England, BA14 6LL
          <br />
          Email: <a href="mailto:support@potatopos.com">support@potatopos.com</a>
        </p>
      </div>
      </div>
    </div>
  )
}
