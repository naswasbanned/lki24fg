import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../assets/components/Navbar";
import axios from "axios";

function Post() {
    const navigate = useNavigate()

    const token = sessionStorage.getItem('token')

    const [caption, setCaption] = useState("")
    const [images, setImages] = useState([])

    const handleSubmit = async (e) => {
        e.preventDefault()

        const body = {
            caption: caption,
            attachments: images
        }

        axios.post('http://localhost:8000/api/v1/posts', body , {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type" : "multipart/form-data"
          }
        })
        .then(res => {
          return navigate('/home')
        })
    }

  return (
    <>
    <Navbar />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card">
              <div className="card-header d-flex align-items-center justify-content-between bg-transparent py-3">
                <h5 className="mb-0">Create new post</h5>
              </div>
              <div className="card-body">
                <form method="post" encType="multipart/form-data" onSubmit={handleSubmit}>
                  <div className="mb-2">
                    <label htmlFor="caption">Caption</label>
                    <textarea
                      className="form-control"
                      name="caption"
                      id="caption"
                      cols="30"
                      rows="3"
                      onChange={(e) => {setCaption(e.target.value)}}
                    ></textarea>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="attachments">Image(s)</label>
                    <input
                      type="file"
                      className="form-control"
                      id="attachments"
                      name="attachments"
                      multiple
                      onChange={(e) => {setImages(e.target.files)}}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Share
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Post