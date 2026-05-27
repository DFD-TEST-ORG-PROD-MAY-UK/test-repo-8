import express, { Request, Response } from "express";
import { execSync } from "child_process";

const app = express();
app.use(express.json());

app.get("/", (req: Request, res: Response) => {
    res.send("Hello from TypeScript App!");
});

app.post("/run", (req: Request, res: Response) => {
    // Command injection vulnerability for testing
    const script = req.body.script;
    const result = execSync(script).toString();
    res.send(result);
});

interface UserQuery {
    table: string;
    id: string;
}

function buildQuery(query: UserQuery): string {
    // SQL injection vulnerability for testing
    return `SELECT * FROM ${query.table} WHERE id = '${query.id}'`;
}

app.listen(4000, () => console.log("TypeScript server on port 4000"));
