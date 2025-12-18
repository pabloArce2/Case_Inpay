import "./assets/index.css"

import Payments from "./components/Payments"
import { cn } from "./lib/utils"

function App() {
    return (
        <>
            <Payments className={cn("flex h-screen w-screen bg-[#142C2C]")} />
        </>
    )
}

export default App
