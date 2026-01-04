namespace Sport.Entitis
{
    public class States
    {
        public int Id { get; set; }
        public string StateName { get; set; }
        public DateTime CreateDate { get; set; }
        public int IsActive { get; set; }
        public Orders Orders { get; set; }

    }
}
