export default function StatusBadge({ active }) {
    return (
        <p style={{ color: active ? "green" : "red" }}>
            ●
        </p>
    )
}