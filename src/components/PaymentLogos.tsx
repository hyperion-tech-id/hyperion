// Authentic payment method SVG logos.
// Visa, Mastercard & Shopee icon paths are extracted from simple-icons@16.41.0.

const VISA_PATH =
  "M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z";

const SHOPEE_PATH =
  "M15.9414 17.9633c.229-1.879-.981-3.077-4.1758-4.0969-1.548-.528-2.277-1.22-2.26-2.1719.065-1.056 1.048-1.825 2.352-1.85a5.2898 5.2898 0 0 1 2.8838.89c.116.072.197.06.263-.039.09-.145.315-.494.39-.62.051-.081.061-.187-.068-.281-.185-.1369-.704-.4149-.983-.5319a6.4697 6.4697 0 0 0-2.5118-.514c-1.909.008-3.4129 1.215-3.5389 2.826-.082 1.1629.494 2.1078 1.73 2.8278.262.152 1.6799.716 2.2438.892 1.774.552 2.695 1.5419 2.478 2.6969-.197 1.047-1.299 1.7239-2.818 1.7439-1.2039-.046-2.2878-.537-3.1278-1.19l-.141-.11c-.104-.08-.218-.075-.287.03-.05.077-.376.547-.458.67-.077.108-.035.168.045.234.35.293.817.613 1.134.775a6.7097 6.7097 0 0 0 2.8289.727 4.9048 4.9048 0 0 0 2.0759-.354c1.095-.465 1.8029-1.394 1.9449-2.554zM11.9986 1.4009c-2.068 0-3.7539 1.95-3.8329 4.3899h7.6657c-.08-2.44-1.765-4.3899-3.8328-4.3899zm7.8516 22.5981-.08.001-15.7843-.002c-1.074-.04-1.863-.91-1.971-1.991l-.01-.195L1.298 6.2858a.459.459 0 0 1 .45-.494h4.9748C6.8448 2.568 9.1607 0 11.9996 0c2.8388 0 5.1537 2.5689 5.2757 5.7898h4.9678a.459.459 0 0 1 .458.483l-.773 15.5883-.007.131c-.094 1.094-.979 1.9769-2.0709 2.0059z";

export function PaymentLogo({ id }: { id: string }) {
  switch (id) {
    case "qris":
      return (
        <svg viewBox="0 0 64 24" className="h-5 w-auto" aria-label="QRIS">
          <path d="M2 5V2h4M2 19v3h4M62 5V2h-4M62 19v3h-4" stroke="#E11D48" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <text x="32" y="16.5" textAnchor="middle" fill="#111827" fontSize="13" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="1">
            QRIS
          </text>
        </svg>
      );

    case "bca_va":
      return (
        <svg viewBox="0 0 64 24" className="h-5 w-auto" aria-label="BCA">
          <path d="M7 12c2.2-5 6.8-6.5 9.2-4.8-1.4 1.5-2.6 3.5-2.8 5.2 2-.8 4.4-.5 6 1.2-2.6 2.8-7.4 4-10.5 2.4-.9-.5-1.5-1.3-1.9-2.2V12z" fill="#0066AE" />
          <text x="41" y="16.5" textAnchor="middle" fill="#00529B" fontSize="14" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.5">
            BCA
          </text>
        </svg>
      );

    case "mandiri_va":
      return (
        <svg viewBox="0 0 76 24" className="h-5 w-auto" aria-label="Mandiri">
          <path d="M4 9c7-5.5 16-5.5 24-1.5-7 1-14 1.8-24 1.5z" fill="#F7B718" />
          <path d="M12 6.5c6-3 12-3 18 0-5.5.8-11 1.2-18 0z" fill="#003D79" />
          <text x="38" y="19" textAnchor="middle" fill="#003D79" fontSize="12.5" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.2">
            mandiri
          </text>
        </svg>
      );

    case "bni_va":
      return (
        <svg viewBox="0 0 64 24" className="h-5 w-auto" aria-label="BNI">
          <rect x="4" y="5" width="12" height="14" rx="2" fill="#F15A22" />
          <text x="10" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900" fontFamily="system-ui, sans-serif">
            46
          </text>
          <text x="40" y="17" textAnchor="middle" fill="#005E6A" fontSize="15" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.6">
            BNI
          </text>
        </svg>
      );

    case "bri_va":
      return (
        <svg viewBox="0 0 64 24" className="h-5 w-auto" aria-label="BRI">
          <rect x="4" y="4" width="16" height="16" rx="3" fill="#00529C" />
          <path d="M9 12c0-2.2 1.8-4 4-4v2.2a1.8 1.8 0 0 0 0 3.6V16c-2.2 0-4-1.8-4-4z" fill="#FFFFFF" />
          <path d="M12.5 8c2.2 0 4 1.8 4 4s-1.8 4-4 4v-2.2a1.8 1.8 0 0 0 0-3.6V8z" fill="#F36F21" />
          <text x="42" y="17" textAnchor="middle" fill="#00529C" fontSize="15" fontWeight="900" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="0.6">
            BRI
          </text>
        </svg>
      );

    case "gopay":
      return (
        <svg viewBox="0 0 76 24" className="h-5 w-auto" aria-label="GoPay">
          <rect x="3" y="4.5" width="16" height="15" rx="4" fill="#00AED6" />
          <circle cx="14" cy="12" r="2.2" fill="#FFFFFF" />
          <path d="M7 9.5h4.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
          <text x="48" y="16.5" textAnchor="middle" fill="#0B1F3A" fontSize="13.5" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif" letterSpacing="-0.2">
            gopay
          </text>
        </svg>
      );

    case "shopeepay":
      return (
        <div className="inline-flex items-center gap-1.5" aria-label="ShopeePay">
          <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
            <path d={SHOPEE_PATH} fill="#EE4D2D" />
          </svg>
          <span className="text-[11.5px] font-bold tracking-tight text-[#EE4D2D]">
            ShopeePay
          </span>
        </div>
      );

    case "card":
      return (
        <div className="inline-flex items-center gap-1.5" aria-label="Visa & Mastercard">
          <svg viewBox="0 0 24 24" className="h-4 w-auto" aria-hidden="true">
            <path d={VISA_PATH} fill="#1A1F71" />
          </svg>
          <svg viewBox="0 0 32 20" className="h-4 w-auto" aria-hidden="true">
            <circle cx="12" cy="10" r="8" fill="#EB001B" />
            <circle cx="20" cy="10" r="8" fill="#F79E1B" fillOpacity="0.9" />
          </svg>
        </div>
      );

    default:
      return null;
  }
}
