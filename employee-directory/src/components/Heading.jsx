export default function Heading(){
    console.count('Heading rendered');
    return (
        <header>    
            <h1 className="text-3xl border-b py-5 font-extrabold">Employee Data</h1>
        </header>
    )
}