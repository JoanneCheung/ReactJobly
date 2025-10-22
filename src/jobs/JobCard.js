import React, { useContext, useState, useEffect } from "react";
import UserContext from "../UserContext";
import "./JobCard.css";

/** Show limited information about a job.
 *
 * Is rendered by JobCardList to show a "card" for each job.
 *
 * JobCardList -> JobCard
 */

function JobCard({ id, title, salary, equity, companyName }) {
  console.debug("JobCard");

  const { hasAppliedToJob, applyToJob } = useContext(UserContext);
  const [applied, setApplied] = useState();

  useEffect(function updateAppliedStatus() {
    console.debug("JobCard useEffect updateAppliedStatus", "id=", id);

    setApplied(hasAppliedToJob(id));
  }, [id, hasAppliedToJob]);

  /** Apply for a job */
  async function handleApply(evt) {
    if (hasAppliedToJob(id)) return;
    applyToJob(id);
    setApplied(true);
  }

  return (
    <div className="JobCard card">
      <div className="card-body">
        <h6 className="card-title">{title}</h6>
        {companyName && <p><small>Company: {companyName}</small></p>}
        <div>
          <small>Salary: {formatSalary(salary)}</small>
        </div>
        <div>
          <small>Equity: {formatEquity(equity)}</small>
        </div>
        <button
          className={`btn btn-sm ${applied ? "btn-secondary" : "btn-primary"} float-right`}
          onClick={handleApply}
          disabled={applied}
        >
          {applied ? "Applied" : "Apply"}
        </button>
      </div>
    </div>
  );
}

/** Format salary with commas and dollar sign */
function formatSalary(salary) {
  if (!salary) return "N/A";
  return "$" + salary.toLocaleString();
}

/** Format equity as percentage */
function formatEquity(equity) {
  if (!equity) return "N/A";
  return `${(parseFloat(equity) * 100).toFixed(2)}%`;
}

export default JobCard;