export function AppLogo(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M5 22v-5l-1-1v-4l1-1v-2l1-1h3l1-1h2l1 1h3l1 1v2l1 1v4l-1 1v5" />
            <path d="M2 22h20" />
            <path d="M17 2h-2v2h2v-2z" />
            <path d="M7 2h2v2H7v-2z" />
            <path d="M12 18v-4" />
            <path d="M12 8V6" />
        </svg>
    )
}
