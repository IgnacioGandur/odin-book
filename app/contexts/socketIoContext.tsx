import { socket } from "~/socket";
import {
    createContext,
    useContext,
    useState,
    useEffect,
    type ReactNode,
} from "react";

type SocketIoContextType = {
    isConnected: boolean;
} | null;

const SocketIoContext = createContext<SocketIoContextType>(null);

export function SocketIoContextProvider({ children }: { children: ReactNode }) {
    const [isConnected, setIsConnected] = useState(socket.connected);

    useEffect(() => {
        function onConnect() {
            setIsConnected(true);
        }

        function onDisconnect() {
            setIsConnected(false);
        }

        socket.on("connect", onConnect);
        socket.on("disconnect", onDisconnect);

        return () => {
            socket.off("connect", onConnect);
            socket.off("disconnect", onDisconnect);
        };
    }, []);

    return (
        <SocketIoContext.Provider value={{ isConnected }}>
            {children}
        </SocketIoContext.Provider>
    );
}

export function useSocketIo() {
    const context = useContext(SocketIoContext);

    if (context === null) {
        throw new Error(
            "useSocketIo should be used inside a <SocketIoContextProvider>",
        );
    }

    return context;
}
