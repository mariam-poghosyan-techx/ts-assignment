export function capitalize(str: string):string{
    if(!str) return "";
    return str[0].toUpperCase() + str.slice(1);
}

export function logMessage(message: string):void {
    console.log(`[LOG]: ${message}`)
}

