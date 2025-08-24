const tripsEndpoint = "http://localhost:3000/api/trips";
const options = {
    method: "GET",
    headers: {
        Accept: "application/json",
    },
};

const travel = async function(req, res, next) {
    await fetch(tripsEndpoint, options)
        .then((res) => res.json())
        .then((json) => {
            const q = (req.query.q || "").toLowerCase().trim();
            if (q) {
                json = (Array.isArray(json) ? json : []).filter((t) => {
                    const hay = [t.code, t.name, t.resort, t.description]
                        .filter(Boolean)
                        .join(" ")
                        .toLowerCase();
                    return hay.includes(q);
                });
            }

            let message = null;
            if (!(json instanceof Array)) {
                message = "API lookup error";
                json = [];
            } else {
                if (!json.length) {
                    message = "No trips exist in our database!";
                }
            }
            res.render("travel", {
                title: "Travlr Getaways",
                trips: json,
                message,
                q: req.query.q || "",
            });
        })
        .catch((err) => res.status(500).send(err.message));
};

module.exports = { travel };
