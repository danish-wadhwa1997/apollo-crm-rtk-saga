import { ChangeEvent, useEffect, useMemo } from "react";
import LeadsCard from "../components/leads-card";
import { ILeadStatus, ILead } from "../types/lead";
import { filterArrayBySearch, filterArrayByStatus } from "../utils/utils";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../store";
import { fetchLeadsRequest, setFilter, setSearch } from "../features/leads/lead-slice";

const LeadsList = () => {
  const dispatch: AppDispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchLeadsRequest("/leads"));
  }, [dispatch]);

  const {
    search,
    filter,
    leads: leadsList,
    isLoading, 
    error
  } = useSelector((state: RootState) => state.lead);

  const filterAndSearch = useMemo((): ILead[] => {
    if (search && !filter) {
      return filterArrayBySearch(leadsList, search, ["name", "notes"]);
    }
    if (filter && !search) {
      return filterArrayByStatus(leadsList, filter, "status");
    }
    if (filter && search) {
      const searchedData = filterArrayBySearch(leadsList, search, [
        "name",
        "notes",
      ]);
      return filterArrayByStatus(searchedData, filter, "status");
    }
    return leadsList;
  }, [search, filter, leadsList.length]);

  if (isLoading) {
    return <div>Loading...</div>;
  } else if (error.status) {
    return <div>{error.errorInfo}</div>;
  }

  const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setSearch(e.target.value));
  };

  const handleFilter = (e: ChangeEvent<HTMLSelectElement>) => {
    const value: ILeadStatus = e.target.value as ILeadStatus;
    dispatch(setFilter(value));
  };

  return (
    <div>
      <input value={search} onChange={handleSearch} />
      <select value={filter} onChange={handleFilter}>
        <option value={""}>{"All"}</option>
        {Object.values(ILeadStatus).map((status) => (
          <option value={status} key={status}>
            {status.toUpperCase()}
          </option>
        ))}
      </select>
      <div>
        {filterAndSearch.length > 0 &&
          filterAndSearch.map((lead) => (
            <LeadsCard key={lead.email + lead.createdAt} {...lead} />
          ))}
      </div>
    </div>
  );
};

export default LeadsList;
