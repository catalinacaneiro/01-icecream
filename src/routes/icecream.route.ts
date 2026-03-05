import { Router, Request, Response} from "express";



// I varje ROUTE fil så skapar man en router som exporterar automatisk router från express 

const icecreamRouter = Router(); 

icecreamRouter.get("/", (req: Request, res: Response) => {
    res.json({ message: "Hello frpm icecream route! "}) // denna kod ska fixas så att den hämtar från databas som vi skapar i MySQL 
});


export default icecreamRouter; 