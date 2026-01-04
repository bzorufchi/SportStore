using Microsoft.AspNetCore.Mvc;
using Sport.Entitis;
using Sport.Models;
using Sport.Entitis;

namespace Sport.API
{
    [Route("api/Ticket")]
    [ApiController]
    public class TicketApiService : ControllerBase
    {
        private readonly SportDbContext context;

        public TicketApiService(SportDbContext context)
        {
            this.context = context;
        }
        [HttpPost("addTicket")]
        public bool addTicket(addTicketInput input)
        {
            try
            {
                context.Ticket.Add(new Ticket()
                {
                    Email = input.Email,
                    IsFavorite = input.IsFavorite,
                    CreateDate = DateTime.Now
                });
                context.SaveChanges();
                return true;
            }
            catch
            {
                return false;
            }
        }
    }
}
