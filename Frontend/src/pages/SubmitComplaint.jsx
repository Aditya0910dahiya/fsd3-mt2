import ComplaintForm from "../components/ComplaintForm";

function SubmitComplaint() {
  return (
    <div className="page">
      <h1>Submit a Complaint</h1>
      <p>Report any campus facility issue here.</p>
      <ComplaintForm />
    </div>
  );
}

export default SubmitComplaint;
