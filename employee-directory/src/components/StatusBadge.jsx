export default function StatusBadge({ active }) {
    return (
        <span clasName={{ color: active ? "text-green-600" : "text-red-600" }}>
            ● {active ? "Active" : "Inactive"}
        </span>
    )
}