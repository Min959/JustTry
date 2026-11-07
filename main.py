
import csv
import webbrowser
import threading

from pathlib import Path
from datetime import datetime

from flask import Flask, render_template_string, jsonify, request, send_file
from werkzeug.serving import make_server


# ==================================================
# 1. SYSTEM CONFIGURATION
# ==================================================

HOST = "127.0.0.1"
DEFAULT_PORT = 8080
MAX_PORT_OFFSET = 77

BASE_DIR = Path(__file__).resolve().parent

RESULT_DIR = BASE_DIR / "result"
OUTPUT_DIR = BASE_DIR / "output"

MAX_COLUMNS = 15

# 建立資料夾
RESULT_DIR.mkdir(parents=True, exist_ok=True)
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)


# ==================================================
# 2. HTML TEMPLATE
# ==================================================

HTML = """
<!DOCTYPE html>
<html lang="zh-TW">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Python Local Web</title>

    <style>

        body {
            margin: 0;
            padding: 30px;
            font-family: Arial, sans-serif;
            background: #f4f6f9;
            color: #333;
        }

        .container {
            max-width: 1400px;
            margin: auto;
        }

        h1 {
            margin-bottom: 25px;
        }

        .clock {
            padding: 15px;
            background: white;
            border-radius: 8px;
            font-size: 20px;
            font-weight: bold;
        }

        #local-time {
            margin-left: 10px;
            color: #2563eb;
        }

        .toolbar {
            margin: 20px 0;
            display: flex;
            gap: 10px;
        }

        button {
            padding: 10px 20px;
            border: none;
            border-radius: 5px;
            background: #2563eb;
            color: white;
            cursor: pointer;
            font-size: 15px;
        }

        button:disabled {
            background: #999;
            cursor: not-allowed;
        }

        #status {
            margin-bottom: 15px;
            color: #555;
        }

        .table-container {
            overflow-x: auto;
            background: white;
            border-radius: 8px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            white-space: nowrap;
        }

        th, td {
            padding: 12px;
            border: 1px solid #ddd;
            text-align: center;
        }

        th {
            background: #e8eef8;
        }

        tr:nth-child(even) {
            background: #f8fafc;
        }

    </style>

</head>

<body>

<div class="container">

    <h1>Python Local Web</h1>

    <!-- Local Clock -->

    <div class="clock">

        Local Time:

        <span id="local-time">Loading...</span>

    </div>


    <!-- Buttons -->

    <div class="toolbar">

        <button id="load-btn">
            Load CSV
        </button>

        <button id="export-btn" disabled>
            Export TXT
        </button>

    </div>


    <!-- Status -->

    <div id="status">
        Please load CSV file.
    </div>


    <!-- Data Table -->

    <div class="table-container">

        <table>

            <thead>
                <tr id="table-header"></tr>
            </thead>

            <tbody id="table-body"></tbody>

        </table>

    </div>

</div>


<script>

// ==================================================
// 3. LOCAL CLOCK
// ==================================================

function updateClock() {

    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const hour = String(now.getHours()).padStart(2, "0");
    const minute = String(now.getMinutes()).padStart(2, "0");
    const second = String(now.getSeconds()).padStart(2, "0");

    const time =
        `${year}-${month}-${day} ${hour}:${minute}:${second}`;

    document.getElementById("local-time").textContent = time;

}

updateClock();

setInterval(updateClock, 1000);


// ==================================================
// 4. CSV DATA
// ==================================================

let csvData = null;


async function loadCSV() {

    const status = document.getElementById("status");

    try {

        status.textContent = "Loading CSV...";

        const response = await fetch("/api/csv");

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error);
        }

        csvData = data;

        renderTable(data);

        document.getElementById("export-btn").disabled = false;

        status.textContent =
            `Loaded: ${data.filename} | Rows: ${data.rows.length}`;

    }

    catch (error) {

        status.textContent = `Error: ${error.message}`;

    }

}


// ==================================================
// 5. RENDER TABLE
// ==================================================

function renderTable(data) {

    const header = document.getElementById("table-header");
    const body = document.getElementById("table-body");

    header.innerHTML = "";
    body.innerHTML = "";

    // Create columns

    data.columns.forEach(column => {

        const th = document.createElement("th");

        th.textContent = column;

        header.appendChild(th);

    });


    // Create rows

    data.rows.forEach(row => {

        const tr = document.createElement("tr");

        data.columns.forEach((column, index) => {

            const td = document.createElement("td");

            td.textContent = row[index] ?? "";

            tr.appendChild(td);

        });

        body.appendChild(tr);

    });

}


// ==================================================
// 6. EXPORT TXT
// ==================================================

async function exportTXT() {

    if (!csvData) return;

    try {

        const response = await fetch("/api/export", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(csvData)

        });

        if (!response.ok) {

            const error = await response.json();

            throw new Error(error.error);

        }

        const blob = await response.blob();

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "result.txt";

        document.body.appendChild(link);

        link.click();

        link.remove();

        URL.revokeObjectURL(url);

        document.getElementById("status").textContent =
            "TXT exported successfully.";

    }

    catch (error) {

        document.getElementById("status").textContent =
            `Export Error: ${error.message}`;

    }

}


// ==================================================
// 7. BUTTON EVENTS
// ==================================================

document.getElementById("load-btn")
    .addEventListener("click", loadCSV);

document.getElementById("export-btn")
    .addEventListener("click", exportTXT);

</script>

</body>
</html>
"""


# ==================================================
# 8. FLASK APPLICATION
# ==================================================

app = Flask(__name__)


@app.route("/")
def index():

    return render_template_string(HTML)


# ==================================================
# 9. CSV MANAGER
# ==================================================

@app.route("/api/csv", methods=["GET"])
def load_csv():

    try:

        files = list(RESULT_DIR.glob("*.csv"))

        if not files:
            return jsonify({
                "error": "No CSV file found."
            }), 404

        # Find latest CSV
        latest_file = max(
            files,
            key=lambda file: file.stat().st_mtime
        )

        rows = []

        with latest_file.open(
            "r",
            encoding="utf-8-sig",
            newline=""
        ) as file:

            reader = csv.reader(file)

            for row in reader:
                rows.append(row[:MAX_COLUMNS])

        columns = [
            f"欄位{i}"
            for i in range(1, MAX_COLUMNS + 1)
        ]

        return jsonify({
            "filename": latest_file.name,
            "columns": columns,
            "rows": rows
        })

    except Exception as error:

        return jsonify({
            "error": str(error)
        }), 500


# ==================================================
# 10. TXT EXPORT
# ==================================================

@app.route("/api/export", methods=["POST"])
def export_txt():

    try:

        data = request.get_json()

        columns = data["columns"]
        rows = data["rows"]

        filename = datetime.now().strftime(
            "result_%Y%m%d_%H%M%S.txt"
        )

        file_path = OUTPUT_DIR / filename

        with file_path.open(
            "w",
            encoding="utf-8"
        ) as file:

            file.write("\t".join(columns) + "\n")

            for row in rows:

                file.write(
                    "\t".join(map(str, row)) + "\n"
                )

        return send_file(
            file_path,
            as_attachment=True,
            download_name=filename
        )

    except Exception as error:

        return jsonify({
            "error": str(error)
        }), 500


# ==================================================
# 11. PORT MANAGER
# ==================================================

def create_server():

    for port in range(
        DEFAULT_PORT,
        DEFAULT_PORT + MAX_PORT_OFFSET + 1
    ):

        try:

            server = make_server(
                HOST,
                port,
                app,
                threaded=True
            )

            print(
                f"[INFO] Server started: http://{HOST}:{port}"
            )

            return server, port

        except OSError:

            print(
                f"[WARNING] Port {port} is occupied."
            )

    raise RuntimeError(
        "No available port found."
    )


# ==================================================
# 12. MAIN ENTRY POINT
# ==================================================

def main():

    print("=" * 45)
    print("Python Local Web Application")
    print("=" * 45)

    server, port = create_server()

    url = f"http://{HOST}:{port}"

    print(f"[INFO] Open browser: {url}")
    print("[INFO] Press Ctrl+C to stop server.")

    # Auto open browser
    timer = threading.Timer(
        1.0,
        webbrowser.open,
        args=(url,)
    )

    timer.daemon = True
    timer.start()

    # Start server
    try:

        server.serve_forever()

    except KeyboardInterrupt:

        print("\n[INFO] Server stopped.")

    finally:

        server.server_close()


# ==================================================
# 13. PROGRAM START
# ==================================================

if __name__ == "__main__":
    main()
