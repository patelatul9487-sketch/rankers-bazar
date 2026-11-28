const formatRupees = (amount) =>
    `Rs. ${Number(amount).toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

export default formatRupees;
