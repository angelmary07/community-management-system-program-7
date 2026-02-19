const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 3000;

function readJSON() {
  const data = fs.readFileSync("data.json", "utf-8");
  return JSON.parse(data);
}

function writeJSON(newData) {
  fs.writeFileSync("data.json", JSON.stringify(newData, null, 2), "utf-8");
}

function serveFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html" });
      res.end("<h1>404 - Page Not Found</h1>");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
}

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    serveFile(res, "./pages/index.html", "text/html");
  }

  else if (req.url === "/about") {
    serveFile(res, "./pages/about.html", "text/html");
  }

  else if (req.url === "/complaints") {
    serveFile(res, "./pages/complaints.html", "text/html");
  }

  else if (req.url === "/contact") {
    serveFile(res, "./pages/contact.html", "text/html");
  }

  else if (req.url === "/ratings") {
    serveFile(res, "./pages/ratings.html", "text/html");
  }

  else if (req.url === "/gallery") {
    serveFile(res, "./pages/gallery.html", "text/html");
  }

  else if (req.url.startsWith("/public/css")) {
    const filePath = path.join(__dirname, req.url);
    serveFile(res, filePath, "text/css");
  }

  else if (req.url.startsWith("/public/js")) {
    const filePath = path.join(__dirname, req.url);
    serveFile(res, filePath, "text/javascript");
  }

  // API: Get complaints
  else if (req.url === "/api/complaints" && req.method === "GET") {
    const jsonData = readJSON();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(jsonData.complaints));
  }

  // API: Add complaint
  else if (req.url === "/api/complaints" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const jsonData = readJSON();
      const newComplaint = JSON.parse(body);

      newComplaint.id = jsonData.complaints.length + 1;
      newComplaint.status = "Pending";

      jsonData.complaints.push(newComplaint);
      writeJSON(jsonData);

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Complaint added successfully!" }));
    });
  }

  // API: Get ratings
  else if (req.url === "/api/ratings" && req.method === "GET") {
    const jsonData = readJSON();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(jsonData.ratings));
  }

  // API: Contact form submit
  else if (req.url === "/api/contact" && req.method === "POST") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      const jsonData = readJSON();
      const newContact = JSON.parse(body);

      newContact.id = jsonData.contacts.length + 1;

      jsonData.contacts.push(newContact);
      writeJSON(jsonData);

      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Message sent successfully!" }));
    });
  }

  else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Page Not Found</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
