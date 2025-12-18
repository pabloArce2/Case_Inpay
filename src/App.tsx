import "@/assets/index.css"

import { cn } from "@/lib/utils"
import Payments from "@/components/Payments"

function App() {
    return (
        <>
            <Payments className={cn("flex h-screen w-screen bg-[#142C2C]")} />
        </>
    )
}

export default App
