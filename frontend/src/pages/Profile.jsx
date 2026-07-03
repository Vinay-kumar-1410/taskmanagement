import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        loadProfile();

    }, []);

    const loadProfile = async () => {

        try {

            const res = await api.get("/profile");

            setProfile(res.data);

        } catch (err) {

            console.log(err);

        }

    };

    if (!profile) {

        return <h2 className="text-center mt-5">Loading...</h2>;

    }

    return (

        <div className="container mt-5">

            <div className="card shadow-lg p-5">

                <div className="text-center">

                    <div
                        className="rounded-circle bg-primary text-white d-inline-flex justify-content-center align-items-center"
                        style={{
                            width: "120px",
                            height: "120px",
                            fontSize: "50px",
                            marginBottom: "20px"
                        }}
                    >
                        👤
                    </div>

                    <h2>{profile.user.name}</h2>

                    <p className="text-muted">
                        {profile.user.email}
                    </p>

                </div>

                <hr />

                <div className="row text-center mt-4">

                    <div className="col-md-3 mb-3">

                        <div className="card bg-primary text-white shadow">

                            <div className="card-body">

                                <h1>{profile.totalTasks}</h1>

                                <h5>Total Tasks</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3 mb-3">

                        <div className="card bg-success text-white shadow">

                            <div className="card-body">

                                <h1>{profile.completedTasks}</h1>

                                <h5>Completed</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3 mb-3">

                        <div className="card bg-warning shadow">

                            <div className="card-body">

                                <h1>{profile.inProgressTasks}</h1>

                                <h5>In Progress</h5>

                            </div>

                        </div>

                    </div>

                    <div className="col-md-3 mb-3">

                        <div className="card bg-secondary text-white shadow">

                            <div className="card-body">

                                <h1>{profile.pendingTasks}</h1>

                                <h5>Pending</h5>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="text-center mt-4">

                    <button
                        className="btn btn-dark btn-lg"
                        onClick={() => window.location.href = "/dashboard"}
                    >
                        ← Back to Dashboard
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Profile;