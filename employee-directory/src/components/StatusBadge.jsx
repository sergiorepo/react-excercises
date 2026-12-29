export default function StatusBadge({ active }) {
    return (
        <span style={{ color: active ? "text-green-600" : "text-red-600" }}>
            ● {active ? "Active" : "Inactive"}
        </span>
    )
}